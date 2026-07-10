import { IntakeVoiceAgent } from './intake-voice.js';
import { MatchingAgent } from './matching.js';
import { ExplainerVoiceAgent } from './explainer-voice.js';
import { VoiceIO } from './voice.js';

const DEMO_PERSONAS = {
  farmer: {
    name: 'Ramesh Kumar', age: 42, state: 'Uttar Pradesh',
    occupation: 'farmer', income: 80000, gender: 'male', need: 'farming',
  },
  student: {
    name: 'Priya Sharma', age: 19, state: 'Maharashtra',
    occupation: 'student', income: 250000, gender: 'female', need: 'education',
  },
  widow: {
    name: 'Lakshmi Devi', age: 65, state: 'Tamil Nadu',
    occupation: 'unemployed', income: 40000, gender: 'female', need: 'pension',
  },
  urban_entrepreneur: {
    name: 'Arun Patel', age: 30, state: 'Gujarat',
    occupation: 'self-employed', income: 500000, gender: 'male', need: 'business',
  },
  rural_laborer: {
    name: 'Mangal Singh', age: 28, state: 'Rajasthan',
    occupation: 'laborer', income: 35000, gender: 'male', need: 'employment',
  },
  disabled_student: {
    name: 'Sneha Reddy', age: 22, state: 'Telangana',
    occupation: 'student', income: 200000, gender: 'female', need: 'education',
  },
};

export class OrchestratorVoice {
  constructor(useVoice = true) {
    this.useVoice = useVoice;
    this.voice = useVoice ? new VoiceIO() : null;
  }

  async run(profile = null) {
    const intake = new IntakeVoiceAgent(this.useVoice);
    const matcher = new MatchingAgent();
    const explainer = new ExplainerVoiceAgent(this.useVoice);

    const title = '\n🚀 SCHEME SAHAYAK — Agent Pipeline';
    console.log(title);
    console.log('Agent 1: Intake → Agent 2: Matching → Agent 3: Explainer\n');

    if (this.useVoice) {
      await this.voice.speak('Starting Scheme Sahayak. Three agents will process your request.');
    }

    const userProfile = await intake.runWithProfile(profile);
    console.log('\n✅ Profile:', JSON.stringify(userProfile, null, 2));

    console.log('\nAgent 2: Matching — checking 134 schemes...');
    const results = matcher.match(userProfile);
    results.counts.checked = results.totalSchemes;
    console.log(`✅ ${results.counts.matched} eligible schemes found`);

    console.log('\nAgent 3: Explainer — simplifying results...');
    await explainer.explainAll(results, userProfile);

    return { profile: userProfile, results };
  }

  async runInteractive() {
    const intake = new IntakeVoiceAgent(this.useVoice);
    const matcher = new MatchingAgent();
    const explainer = new ExplainerVoiceAgent(this.useVoice);

    console.log('\n🚀 SCHEME SAHAYAK — Interactive Mode');
    if (this.useVoice) await this.voice.speak('Starting interactive session. I will ask you a few questions.');

    const userProfile = await intake.run();
    console.log('\n✅ Profile collected');

    const results = matcher.match(userProfile);
    results.counts.checked = results.totalSchemes;

    await explainer.explainAll(results, userProfile);
    return { profile: userProfile, results };
  }

  async runAllDemos(speak = false) {
    this.useVoice = speak;
    this.voice = speak ? new VoiceIO() : null;

    console.log('\n' + '='.repeat(70));
    console.log('EXHAUSTIVE DEMO — All Personas');
    console.log('='.repeat(70));

    const results = {};
    for (const [name, profile] of Object.entries(DEMO_PERSONAS)) {
      console.log(`\n${'─'.repeat(70)}`);
      console.log(`🎭 ${name.replace('_', ' ').toUpperCase()}`);
      console.log(`${'─'.repeat(70)}`);
      try {
        const r = await this.run(profile);
        results[name] = {
          matched: r.results.counts.matched,
          top3: r.results.matched.slice(0, 3).map(m => m.scheme.name),
        };
      } catch (e) {
        results[name] = { error: e.message };
      }
    }

    console.log('\n' + '═'.repeat(70));
    console.log('EXHAUSTIVE SUMMARY');
    console.log('═'.repeat(70));
    for (const [name, r] of Object.entries(results)) {
      console.log(`\n🎭 ${name.replace('_', ' ').toUpperCase()}`);
      if (r.error) {
        console.log(`   ❌ Error: ${r.error}`);
      } else {
        console.log(`   ✅ ${r.matched} schemes matched`);
        r.top3.forEach((s, i) => console.log(`   ${i + 1}. ${s}`));
      }
    }
    console.log('\n' + '═'.repeat(70));

    return results;
  }
}
