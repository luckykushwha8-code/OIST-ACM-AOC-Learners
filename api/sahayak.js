import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const schemes = JSON.parse(readFileSync(join(__dirname, '..', 'data', 'schemes.json'), 'utf-8'));

function matchSchemes(profile) {
  const scored = schemes.map(scheme => {
    const el = scheme.eligibility;
    let score = 0, reasons = [], mismatches = [];
    if (el.minAge !== null && profile.age < el.minAge) mismatches.push('age');
    else if (el.minAge !== null && profile.age >= el.minAge) { score += 10; reasons.push('age'); }
    if (el.maxAge !== null && profile.age > el.maxAge) mismatches.push('age max');
    else if (el.maxAge !== null && profile.age <= el.maxAge) { score += 10; reasons.push('age max'); }
    const stateMatch = el.states.includes('All') || el.states.some(s => profile.state.toLowerCase().includes(s.toLowerCase()));
    if (stateMatch) { score += 15; reasons.push('state'); } else mismatches.push('state');
    if (el.maxAnnualIncome !== null) {
      if (profile.income <= el.maxAnnualIncome) { score += 15; reasons.push('income'); } else mismatches.push('income');
    } else score += 5;
    if (el.occupations.length > 0) {
      const occMatch = el.occupations.some(o => profile.occupation.toLowerCase().includes(o.toLowerCase()) || o.toLowerCase().includes(profile.occupation.toLowerCase()));
      if (occMatch) { score += 20; reasons.push('occupation'); } else mismatches.push('occupation');
    } else score += 10;
    if (el.genders.some(g => g === profile.gender)) { score += 5; reasons.push('gender'); } else mismatches.push('gender');
    if (el.isWomen && profile.gender === 'female') score += 10;
    if (el.isBPL && profile.income < 60000) score += 10;
    if (el.isSenior && profile.age >= 60) score += 10;
    if (el.isStudent && profile.occupation === 'student') score += 15;
    if (el.isFarmer && profile.occupation === 'farmer') score += 15;
    const needMap = { education: ['Education'], health: ['Health', 'Insurance'], business: ['Business'], farming: ['Agriculture'], housing: ['Housing'], pension: ['Pension', 'Social Welfare'], employment: ['Employment'] };
    if ((needMap[profile.need] || []).some(cat => scheme.category.includes(cat))) { score += 10; reasons.push('need'); }
    return { scheme, score, eligible: mismatches.length === 0, reasons, mismatches };
  });
  scored.sort((a, b) => { if (a.eligible !== b.eligible) return a.eligible ? -1 : 1; return b.score - a.score; });
  const matched = scored.filter(s => s.eligible);
  const maybe = scored.filter(s => !s.eligible).slice(0, 5);
  return { matched: matched.slice(0, 20), maybe, totalSchemes: schemes.length, counts: { matched: matched.length, maybe: maybe.length } };
}

function parseBody(req) {
  return new Promise((resolve) => {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try { resolve(JSON.parse(body)); }
      catch { resolve({}); }
    });
  });
}

export default async function handler(req, res) {
  const origin = req.headers.origin || '*';
  res.setHeader('Access-Control-Allow-Origin', origin);
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const path = (req.url || '').replace(/^\/api\/sahayak/, '').replace(/\/$/, '') || '/';
  const query = Object.fromEntries(new URL(req.url, 'http://localhost').searchParams);

  try {
    if (path === '/health') return res.json({ status: 'ok', schemes: schemes.length });

    if (path === '/stats') {
      const categories = {};
      for (const s of schemes) for (const cat of s.category) categories[cat] = (categories[cat] || 0) + 1;
      return res.json({ total: schemes.length, categories });
    }

    if (path === '/schemes') {
      const page = parseInt(query.page) || 1;
      const limit = parseInt(query.limit) || 20;
      const start = (page - 1) * limit;
      const sliced = schemes.slice(start, start + limit);
      return res.json({ schemes: sliced.map(s => ({ id: s.id, name: s.name, category: s.category, benefit: s.benefit, description: s.description })), total: schemes.length, page, totalPages: Math.ceil(schemes.length / limit) });
    }

    if (path.startsWith('/scheme/')) {
      const id = path.split('/')[2];
      const scheme = schemes.find(s => s.id === id);
      if (!scheme) return res.status(404).json({ error: 'Not found' });
      return res.json({ scheme });
    }

    if (path === '/match') {
      const body = req.method === 'POST' ? await parseBody(req) : query;
      const { age, state, income, occupation, gender, need } = body;
      if (!age || !state || income === undefined || !occupation || !gender || !need) {
        return res.status(400).json({ error: 'Missing fields' });
      }
      return res.json(matchSchemes({ age: Number(age), state, income: Number(income), occupation, gender, need }));
    }

    if (path === '/explain') {
      const body = req.method === 'POST' ? await parseBody(req) : query;
      const { schemeIds } = body;
      if (!Array.isArray(schemeIds)) return res.status(400).json({ error: 'schemeIds required' });
      const explanations = schemeIds.map(id => {
        const s = schemes.find(x => x.id === id);
        if (!s) return null;
        const el = s.eligibility;
        const parts = [];
        if (el.minAge !== null) parts.push(`Min age: ${el.minAge}`);
        if (el.maxAge !== null) parts.push(`Max age: ${el.maxAge}`);
        return { name: s.name, description: s.description, benefit: s.benefit, documents: s.documents, applicationProcess: s.applicationProcess, officialLink: s.officialLink, eligibilitySummary: parts.join(' | ') };
      }).filter(Boolean);
      return res.json({ explanations });
    }

    res.status(404).json({ error: 'Not found' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
