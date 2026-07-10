import { VoiceIO } from './voice.js';

export class ExplainerVoiceAgent {
  constructor(useVoice = true) {
    this.voice = useVoice ? new VoiceIO() : null;
    this.useVoice = useVoice;
  }

  simplify(scheme) {
    const n = scheme.name;
    const b = scheme.benefit;
    const d = scheme.documents.join(', ');
    const p = scheme.applicationProcess;
    const l = scheme.officialLink;

    return `**${n}**\n${scheme.description}\n✅ Benefit: ${b}\n📋 Documents: ${d}\n📝 How to apply: ${p}\n🔗 Official link: ${l}`;
  }

  speakSummary(profile, matched, counts) {
    if (!this.useVoice) return;
    const intro = `Hello ${profile.name}. We checked ${counts.checked} schemes and found ${counts.matched} schemes you may be eligible for.`;
    this.voice.speak(intro);

    if (matched.length > 0) {
      const top = matched[0].scheme;
      setTimeout(() => {
        this.voice.speak(`The top scheme for you is ${top.name}. ${top.benefit}.`);
      }, 1000);
    }
  }

  async speakResults(profile, matched, counts) {
    if (!this.useVoice) return;

    const name = profile.name || 'User';
    await this.voice.speak(`Hello ${name}. We found ${counts.matched} schemes for you.`);

    if (matched.length === 0) {
      await this.voice.speak('Sorry, no schemes matched your profile.');
      return;
    }

    const topFew = matched.slice(0, 3);
    for (const { scheme } of topFew) {
      await this.voice.speak(`Scheme: ${scheme.name}. ${scheme.benefit.substring(0, 150)}.`);
    }

    if (matched.length > 3) {
      await this.voice.speak(`And ${matched.length - 3} more schemes. Visit the official links for details.`);
    }
  }

  async explainAll(results, profile) {
    const { matched, counts } = results;

    console.log('\n' + '═'.repeat(60));
    console.log(`\n🎯 ${profile.name || 'User'} — ${counts.matched} schemes found:\n`);

    if (matched.length === 0) {
      console.log('No matching schemes. Try different details.');
      return;
    }

    for (let i = 0; i < Math.min(matched.length, 15); i++) {
      const { scheme, score } = matched[i];
      console.log(`${i + 1}. ${scheme.name}`);
      console.log(`   ${scheme.description}`);
      console.log(`   ✅ ${scheme.benefit}`);
      console.log(`   📝 ${scheme.officialLink}`);
      console.log('');
    }

    if (matched.length > 15) {
      console.log(`... and ${matched.length - 15} more schemes (${matched.length} total)`);
    }

    console.log('═'.repeat(60));

    if (this.useVoice) {
      await this.speakResults(profile, matched, counts);
    }
  }
}
