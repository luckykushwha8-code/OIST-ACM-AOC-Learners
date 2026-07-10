import { exec } from 'child_process';

export class ExplainerAgent {
  constructor(language = 'english') {
    this.language = language;
  }

  simplify(scheme, profile) {
    const lang = this.language;
    const name = scheme.name;
    const benefit = scheme.benefit;
    const docs = scheme.documents.join(', ');
    const process = scheme.applicationProcess;
    const link = scheme.officialLink;

    if (lang === 'hindi') {
      return `**${name}** - ${scheme.description}\n\n` +
        `✅ **लाभ:** ${benefit}\n\n` +
        `📋 **आवश्यक दस्तावेज़:** ${docs}\n\n` +
        `📝 **आवेदन प्रक्रिया:** ${process}\n\n` +
        `🔗 **आधिकारिक लिंक:** ${link}`;
    }

    return `**${name}** — ${scheme.description}\n\n` +
      `✅ **What you get:** ${benefit}\n\n` +
      `📋 **Documents needed:** ${docs}\n\n` +
      `📝 **How to apply:** ${process}\n\n` +
      `🔗 **Apply online here:** ${link}`;
  }

  async speak(text, lang = 'en') {
    return new Promise((resolve) => {
      const cleanText = text.replace(/[*#✅📋📝🔗]/g, '').replace(/\n/g, ' ').substring(0, 500);
      const cmd = `Add-Type -AssemblyName System.Speech; $speak = New-Object System.Speech.Synthesis.SpeechSynthesizer; $speak.Rate = -1; $speak.Speak("${cleanText.replace(/"/g, '\\"')}");`;
      exec(`powershell -command "${cmd.replace(/"/g, '\\"')}"`, () => resolve());
    });
  }

  async explainSingle(scheme, profile, doSpeak = false) {
    const text = this.simplify(scheme, profile);
    console.log(`\n${text}\n`);
    console.log('─'.repeat(50));

    if (doSpeak) {
      await this.speak(scheme.name + '. ' + scheme.benefit);
    }
  }

  async explainAll(results, profile) {
    const { matched, counts } = results;
    const lang = this.language;

    console.log('\n' + '═'.repeat(60));
    if (lang === 'hindi') {
      console.log(`\n🎯 नमस्ते ${profile.name || 'उपयोगकर्ता'}! आपके लिए ${counts.matched} योजनाएं उपलब्ध हैं:\n`);
    } else {
      console.log(`\n🎯 Hello ${profile.name || 'User'}! We found ${counts.matched} schemes you may be eligible for:\n`);
    }

    if (matched.length === 0) {
      if (lang === 'hindi') {
        console.log('क्षमा करें, आपकी प्रोफ़ाइल के लिए कोई योजना नहीं मिली। कृपया अपनी जानकारी दोबारा जांचें।');
      } else {
        console.log('Sorry, no schemes matched your profile. Please check your details again.');
      }
      return;
    }

    for (let i = 0; i < matched.length; i++) {
      const { scheme, score } = matched[i];
      if (lang === 'hindi') {
        console.log(`${i + 1}. ${scheme.name}`);
        console.log(`   ${scheme.description}`);
        console.log(`   ✅ लाभ: ${scheme.benefit}`);
        console.log(`   📝 आवेदन: ${scheme.officialLink}`);
        console.log('');
      } else {
        console.log(`${i + 1}. ${scheme.name}`);
        console.log(`   ${scheme.description}`);
        console.log(`   ✅ Benefit: ${scheme.benefit}`);
        console.log(`   📝 Apply: ${scheme.officialLink}`);
        console.log('');
      }
    }

    console.log('═'.repeat(60));

    const doSpeak = await this.askSpeak();
    if (doSpeak && matched.length > 0) {
      const top = matched[0].scheme;
      await this.speak(`Hello ${profile.name}. You are eligible for ${counts.matched} schemes. The top scheme for you is ${top.name}. ${top.benefit}.`);
    }
  }

  askSpeak() {
    return new Promise(resolve => {
      const rl = import('readline/promises').then(async ({ createInterface }) => {
        const rli = createInterface({ input: process.stdin, output: process.stdout });
        const answer = await rli.question('\n🔊 Would you like to hear the results spoken aloud? (yes/no): ');
        rli.close();
        resolve(answer.trim().toLowerCase().startsWith('y'));
      });
    });
  }
}
