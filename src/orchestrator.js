import { IntakeAgent } from './intake.js';
import { MatchingAgent } from './matching.js';
import { ExplainerAgent } from './explainer.js';

export class Orchestrator {
  constructor() {
    this.intake = new IntakeAgent();
    this.matcher = new MatchingAgent();
    this.explainer = null;
  }

  async run(profile = null, doSpeak = false) {
    console.log('🚀 Starting Scheme Sahayak - Government Scheme Eligibility Agent\n');
    console.log('Agent 1: Intake Agent - Collecting your information...');

    const userProfile = await this.intake.runWithProfile(profile);

    console.log('\n✅ Profile collected:');
    console.log(JSON.stringify(userProfile, null, 2));
    console.log('\n─'.repeat(50));

    this.explainer = new ExplainerAgent(userProfile.language || 'english');

    console.log('\nAgent 2: Matching Agent - Cross-referencing against scheme database...');
    const results = this.matcher.match(userProfile);

    console.log(`✅ Analysis complete! Checked ${results.totalSchemes} schemes.`);
    console.log(`   Found ${results.counts.matched} matching schemes.`);
    console.log('\n─'.repeat(50));

    console.log('\nAgent 3: Explainer Agent - Simplifying results for you...');
    await this.explainer.explainAll(results, userProfile);

    return { profile: userProfile, results };
  }

  async runDemo(persona) {
    const profiles = {
      farmer: {
        name: 'Ramesh Kumar',
        age: 42,
        state: 'Uttar Pradesh',
        occupation: 'farmer',
        income: 80000,
        gender: 'male',
        need: 'farming',
      },
      student: {
        name: 'Priya Sharma',
        age: 19,
        state: 'Maharashtra',
        occupation: 'student',
        income: 250000,
        gender: 'female',
        need: 'education',
      },
      widow: {
        name: 'Lakshmi Devi',
        age: 65,
        state: 'Tamil Nadu',
        occupation: 'unemployed',
        income: 40000,
        gender: 'female',
        need: 'pension',
      },
    };

    const profile = profiles[persona];
    if (!profile) throw new Error(`Unknown persona: ${persona}. Choose from: farmer, student, widow`);

    console.log(`\n🎭 DEMO MODE: ${persona.toUpperCase()} persona`);
    return this.run(profile, true);
  }
}
