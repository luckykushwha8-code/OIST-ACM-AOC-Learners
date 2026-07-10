#!/usr/bin/env node
import { OrchestratorVoice } from './src/orchestrator-voice.js';

const args = process.argv.slice(2);
const mode = args[0] || 'interactive';
const useVoice = args.includes('--voice') || args.includes('-v');

const validModes = ['farmer', 'student', 'widow', 'urban_entrepreneur', 'rural_laborer', 'disabled_student', 'all', 'exhaustive', 'interactive', 'help'];

if (mode === 'help' || !validModes.includes(mode)) {
  console.log(`
Scheme Sahayak — Government Scheme Eligibility Agent

Usage: node index.js <mode> [options]

Modes:
  interactive          Answer questions yourself (default)
  farmer               Demo — farmer persona (PM-Kisan, crop insurance)
  student              Demo — student persona (scholarships)
  widow                Demo — elderly widow persona (pension, housing)
  urban_entrepreneur   Demo — business loan schemes
  rural_laborer        Demo — employment & labor schemes
  disabled_student     Demo — disability & education schemes
  all                  Run all 6 demo personas
  exhaustive           Run ALL 6 personas with full scheme breakdown

Options:
  --voice, -v         Enable speech (TTS + voice recognition)

Examples:
  node index.js              # Interactive text mode
  node index.js farmer       # Farmer demo
  node index.js all --voice  # All demos with voice
  node index.js exhaustive   # Full breakdown of all personas
`);
  process.exit(0);
}

const orchestrator = new OrchestratorVoice(useVoice);

async function main() {
  if (mode === 'all' || mode === 'exhaustive') {
    await orchestrator.runAllDemos(useVoice);
  } else if (mode === 'interactive') {
    await orchestrator.runInteractive();
  } else {
    const profiles = {
      farmer: { name: 'Ramesh Kumar', age: 42, state: 'Uttar Pradesh', occupation: 'farmer', income: 80000, gender: 'male', need: 'farming' },
      student: { name: 'Priya Sharma', age: 19, state: 'Maharashtra', occupation: 'student', income: 250000, gender: 'female', need: 'education' },
      widow: { name: 'Lakshmi Devi', age: 65, state: 'Tamil Nadu', occupation: 'unemployed', income: 40000, gender: 'female', need: 'pension' },
      urban_entrepreneur: { name: 'Arun Patel', age: 30, state: 'Gujarat', occupation: 'self-employed', income: 500000, gender: 'male', need: 'business' },
      rural_laborer: { name: 'Mangal Singh', age: 28, state: 'Rajasthan', occupation: 'laborer', income: 35000, gender: 'male', need: 'employment' },
      disabled_student: { name: 'Sneha Reddy', age: 22, state: 'Telangana', occupation: 'student', income: 200000, gender: 'female', need: 'education' },
    };
    const profile = profiles[mode];
    if (!profile) {
      console.log(`Unknown persona: ${mode}. Run 'node index.js help' for options.`);
      process.exit(1);
    }
    console.log(`\n🎭 DEMO: ${mode.replace('_', ' ').toUpperCase()}`);
    await orchestrator.run(profile);
  }
}

main().catch(console.error);
