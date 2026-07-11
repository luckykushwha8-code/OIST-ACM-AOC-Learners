import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { readFileSync, existsSync, statSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 5002;

const app = express();
app.use(cors({ origin: ['http://localhost:3000', 'http://127.0.0.1:3000', 'http://localhost:5002'], credentials: true }));
app.use(express.json());
app.use(express.static(join(__dirname))); // serve index.html at root

// Load schemes
const schemes = JSON.parse(readFileSync(join(__dirname, 'data', 'schemes.json'), 'utf-8'));

// Matching engine (adapted from matching.js)
function matchSchemes(profile) {
  const scored = schemes.map(scheme => {
    const el = scheme.eligibility;
    let score = 0;
    let reasons = [];
    let mismatches = [];

    if (el.minAge !== null && profile.age < el.minAge) {
      mismatches.push(`Age ${profile.age} < min ${el.minAge}`);
    } else if (el.minAge !== null && profile.age >= el.minAge) {
      score += 10;
      reasons.push('meets minimum age');
    }
    if (el.maxAge !== null && profile.age > el.maxAge) {
      mismatches.push(`Age ${profile.age} > max ${el.maxAge}`);
    } else if (el.maxAge !== null && profile.age <= el.maxAge) {
      score += 10;
      reasons.push('under maximum age');
    }

    const isAllIndia = el.states.includes('All');
    const stateMatch = isAllIndia || el.states.some(s => profile.state.toLowerCase().includes(s.toLowerCase()));
    if (stateMatch) {
      score += 15;
      reasons.push('state matches');
    } else {
      mismatches.push(`State ${profile.state} not in covered states`);
    }

    if (el.maxAnnualIncome !== null) {
      if (profile.income <= el.maxAnnualIncome) {
        score += 15;
        reasons.push('within income limit');
      } else {
        mismatches.push(`Income ${profile.income} > max ${el.maxAnnualIncome}`);
      }
    } else {
      score += 5;
      reasons.push('no income limit');
    }

    if (el.occupations.length > 0) {
      const occMatch = el.occupations.some(o => profile.occupation.toLowerCase().includes(o.toLowerCase()) || o.toLowerCase().includes(profile.occupation.toLowerCase()));
      if (occMatch) {
        score += 20;
        reasons.push('occupation matches');
      } else {
        mismatches.push(`Occupation ${profile.occupation} not eligible`);
      }
    } else {
      score += 10;
      reasons.push('no occupation restriction');
    }

    const genderMatch = el.genders.some(g => g === profile.gender);
    if (genderMatch) {
      score += 5;
      reasons.push('gender matches');
    } else {
      mismatches.push(`Gender ${profile.gender} not eligible`);
    }

    if (el.isWomen && profile.gender === 'female') { score += 10; reasons.push('women-specific scheme'); }
    if (el.isBPL && profile.income < 60000) { score += 10; reasons.push('BPL category'); }
    if (el.isRural && ['farmer', 'laborer'].includes(profile.occupation)) { score += 5; reasons.push('rural scheme'); }
    if (el.isSenior && profile.age >= 60) { score += 10; reasons.push('senior citizen scheme'); }
    if (el.isStudent && profile.occupation === 'student') { score += 15; reasons.push('student scheme'); }
    if (el.isFarmer && profile.occupation === 'farmer') { score += 15; reasons.push('farmer scheme'); }

    const needMap = {
      'education': ['Education'],
      'health': ['Health', 'Insurance'],
      'business': ['Business'],
      'farming': ['Agriculture'],
      'housing': ['Housing'],
      'pension': ['Pension', 'Social Welfare'],
      'employment': ['Employment'],
    };
    const relevantCats = needMap[profile.need] || [];
    if (relevantCats.some(cat => scheme.category.includes(cat))) {
      score += 10;
      reasons.push('matches your need');
    }

    return { scheme, score, eligible: mismatches.length === 0, reasons, mismatches };
  });

  scored.sort((a, b) => {
    if (a.eligible !== b.eligible) return a.eligible ? -1 : 1;
    return b.score - a.score;
  });

  const matched = scored.filter(s => s.eligible);
  const maybe = scored.filter(s => !s.eligible).slice(0, 5);

  return {
    matched: matched.slice(0, 20),
    maybe,
    totalSchemes: schemes.length,
    counts: { matched: matched.length, maybe: maybe.length },
  };
}

// Generate plain-language explanation for a scheme
function explainScheme(scheme) {
  if (!scheme) return null;
  return {
    name: scheme.name,
    description: scheme.description,
    benefit: scheme.benefit,
    documents: scheme.documents,
    applicationProcess: scheme.applicationProcess,
    officialLink: scheme.officialLink,
    category: scheme.category,
    eligibilitySummary: formatEligibility(scheme.eligibility),
  };
}

function formatEligibility(el) {
  const parts = [];
  if (el.minAge !== null) parts.push(`Minimum age: ${el.minAge}`);
  if (el.maxAge !== null) parts.push(`Maximum age: ${el.maxAge}`);
  if (el.maxAnnualIncome !== null) parts.push(`Annual income limit: ₹${el.maxAnnualIncome.toLocaleString('en-IN')}`);
  if (el.occupations.length > 0) parts.push(`Target: ${el.occupations.join(', ')}`);
  if (el.genders.length > 0 && el.genders.length < 3) parts.push(`Gender: ${el.genders.join(', ')}`);
  if (el.states.length > 0 && !el.states.includes('All')) parts.push(`States: ${el.states.join(', ')}`);
  if (el.isWomen) parts.push('Women-specific');
  if (el.isBPL) parts.push('For BPL families');
  if (el.isRural) parts.push('Rural areas');
  if (el.isSenior) parts.push('Senior citizens');
  if (el.isStudent) parts.push('Students');
  if (el.isFarmer) parts.push('Farmers');
  return parts.join(' | ');
}

// Routes
app.post('/api/sahayak/match', (req, res) => {
  try {
    const { age, state, income, occupation, gender, need } = req.body;
    if (!age || !state || income === undefined || !occupation || !gender || !need) {
      return res.status(400).json({ error: 'Missing required fields: age, state, income, occupation, gender, need' });
    }
    const profile = { age: Number(age), state, income: Number(income), occupation, gender, need };
    const results = matchSchemes(profile);
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/sahayak/explain', (req, res) => {
  try {
    const { schemeIds } = req.body;
    if (!Array.isArray(schemeIds) || schemeIds.length === 0) {
      return res.status(400).json({ error: 'schemeIds array required' });
    }
    const explanations = schemeIds.map(id => {
      const scheme = schemes.find(s => s.id === id);
      return explainScheme(scheme);
    }).filter(Boolean);
    res.json({ explanations });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/sahayak/schemes', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const start = (page - 1) * limit;
  const sliced = schemes.slice(start, start + limit);
  res.json({
    schemes: sliced.map(s => ({ id: s.id, name: s.name, category: s.category, benefit: s.benefit, description: s.description })),
    total: schemes.length,
    page,
    totalPages: Math.ceil(schemes.length / limit),
  });
});

app.get('/api/sahayak/scheme/:id', (req, res) => {
  const scheme = schemes.find(s => s.id === req.params.id);
  if (!scheme) return res.status(404).json({ error: 'Scheme not found' });
  res.json({ scheme });
});

app.get('/api/sahayak/stats', (req, res) => {
  const categories = {};
  for (const s of schemes) {
    for (const cat of s.category) {
      categories[cat] = (categories[cat] || 0) + 1;
    }
  }
  res.json({ total: schemes.length, categories });
});

app.get('/api/sahayak/health', (req, res) => {
  res.json({ status: 'ok', schemes: schemes.length });
});

app.listen(PORT, () => {
  console.log(`Scheme Sahayak API server running on http://localhost:${PORT}`);
});
