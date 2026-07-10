import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SCHEMES_PATH = join(__dirname, '..', 'data', 'schemes.json');

export class MatchingAgent {
  constructor() {
    this.schemes = JSON.parse(readFileSync(SCHEMES_PATH, 'utf-8'));
  }

  match(profile) {
    const scored = this.schemes.map(scheme => {
      const el = scheme.eligibility;
      let score = 0;
      let reasons = [];
      let mismatches = [];

      // Age check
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

      // State check
      const isAllIndia = el.states.includes('All');
      const stateMatch = isAllIndia || el.states.some(s => profile.state.toLowerCase().includes(s.toLowerCase()));
      if (stateMatch) {
        score += 15;
        reasons.push('state matches');
      } else {
        mismatches.push(`State ${profile.state} not in covered states`);
      }

      // Income check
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

      // Occupation check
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

      // Gender check
      const genderMatch = el.genders.some(g => g === profile.gender);
      if (genderMatch) {
        score += 5;
        reasons.push('gender matches');
      } else {
        mismatches.push(`Gender ${profile.gender} not eligible`);
      }

      // Special checks
      if (el.isWomen && profile.gender === 'female') {
        score += 10;
        reasons.push('women-specific scheme');
      }
      if (el.isBPL && profile.income < 60000) {
        score += 10;
        reasons.push('BPL category');
      }
      if (el.isRural && ['farmer', 'laborer'].includes(profile.occupation)) {
        score += 5;
        reasons.push('rural scheme');
      }
      if (el.isSenior && profile.age >= 60) {
        score += 10;
        reasons.push('senior citizen scheme');
      }
      if (el.isStudent && profile.occupation === 'student') {
        score += 15;
        reasons.push('student scheme');
      }
      if (el.isFarmer && profile.occupation === 'farmer') {
        score += 15;
        reasons.push('farmer scheme');
      }

      // Need-based boost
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

      return {
        scheme,
        score,
        eligible: mismatches.length === 0,
        reasons,
        mismatches,
      };
    });

    // Sort: eligible first, then by score descending
    scored.sort((a, b) => {
      if (a.eligible !== b.eligible) return a.eligible ? -1 : 1;
      return b.score - a.score;
    });

    const matched = scored.filter(s => s.eligible);
    const maybe = scored.filter(s => !s.eligible).slice(0, 5);

    return {
      matched: matched.slice(0, 10),
      maybe: maybe,
      totalSchemes: this.schemes.length,
      counts: {
        matched: matched.length,
        maybe: maybe.length,
      },
    };
  }

  getSchemeById(id) {
    return this.schemes.find(s => s.id === id);
  }
}
