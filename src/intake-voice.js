import readline from 'readline/promises';
import { VoiceIO } from './voice.js';

const QUESTIONS = [
  {
    key: 'name',
    en: 'What is your name?',
    hi: 'आपका नाम क्या है?',
    parse: v => v.trim(),
  },
  {
    key: 'age',
    en: 'What is your age?',
    hi: 'आपकी उम्र क्या है?',
    parse: v => {
      const nums = v.match(/\d+/g);
      return nums ? parseInt(nums[0], 10) : NaN;
    },
  },
  {
    key: 'state',
    en: 'Which state do you live in? (e.g., Uttar Pradesh, Maharashtra, Kerala, Tamil Nadu)',
    hi: 'आप किस राज्य में रहते हैं? (जैसे, उत्तर प्रदेश, महाराष्ट्र, केरल, तमिलनाडु)',
    parse: v => v.trim(),
  },
  {
    key: 'occupation',
    en: 'What is your occupation? Options: farmer, student, laborer, business, employed, or unemployed',
    hi: 'आपका व्यवसाय क्या है? विकल्प: किसान, छात्र, मजदूर, व्यवसाय, नौकरीपेशा, या बेरोजगार',
    parse: v => {
      const val = v.toLowerCase().trim();
      if (/farmer|kisan|farming|kheti|agriculture/.test(val)) return 'farmer';
      if (/student|padhne|college|school|studying/.test(val)) return 'student';
      if (/laborer|mazdoor|labour|worker|construction/.test(val)) return 'laborer';
      if (/self|business|vyapar|shop|enterprise|vendor/.test(val)) return 'self-employed';
      if (/unemployed|bekar|no job|jobless|looking/.test(val)) return 'unemployed';
      if (/employed|naukri|job|service|office/.test(val)) return 'employed';
      return val;
    },
  },
  {
    key: 'income',
    en: 'What is your approximate annual household income in rupees? (e.g., 50000, 200000, 500000)',
    hi: 'आपकी वार्षिक पारिवारिक आय लगभग कितनी रुपये में है? (जैसे, 50000, 200000, 500000)',
    parse: v => {
      const nums = v.match(/\d+/g);
      return nums ? parseInt(nums.join(''), 10) : 0;
    },
  },
  {
    key: 'gender',
    en: 'What is your gender? male or female',
    hi: 'आपका लिंग क्या है? पुरुष या महिला',
    parse: v => {
      const val = v.toLowerCase().trim();
      if (/female|mahila|woman|women|girl|ladki/.test(val)) return 'female';
      return 'male';
    },
  },
  {
    key: 'need',
    en: 'What are you looking for? Options: education, health, business, farming, housing, pension, or employment',
    hi: 'आप क्या ढूंढ रहे हैं? विकल्प: शिक्षा, स्वास्थ्य, व्यवसाय, खेती, आवास, पेंशन, या रोजगार',
    parse: v => {
      const val = v.toLowerCase().trim();
      if (/education|padhai|padhne|scholarship|school|college|study/.test(val)) return 'education';
      if (/health|swasthya|medical|hospital|insurance|bima/.test(val)) return 'health';
      if (/business|vyapar|loan|trade|enterprise|shop/.test(val)) return 'business';
      if (/farming|kheti|kisan|farmer|agriculture|crop/.test(val)) return 'farming';
      if (/housing|makan|ghar|house|awas|roof/.test(val)) return 'housing';
      if (/pension|vridha|old age|retire/.test(val)) return 'pension';
      if (/employment|rozgar|naukri|job|skill|training|work/.test(val)) return 'employment';
      return val;
    },
  },
];

export class IntakeVoiceAgent {
  constructor(useVoice = true) {
    this.voice = useVoice ? new VoiceIO() : null;
    this.useVoice = useVoice;
  }

  async askQuestion(q, rl) {
    const text = `${q.en}\n${q.hi}`;

    if (this.useVoice) {
      await this.voice.speak(q.en);
      console.log(`\n${text}`);
      const heard = await this.voice.listen(8000);
      if (heard) return heard;
      console.log('  (switching to text input...)');
    }

    const answer = await rl.question('');
    return answer;
  }

  async run() {
    const rl = this.useVoice ? null : (await import('readline/promises')).createInterface({ input: process.stdin, output: process.stdout });
    const rlForText = this.useVoice ? (await import('readline/promises')).createInterface({ input: process.stdin, output: process.stdout }) : rl;

    console.log('\n' + '═'.repeat(60));
    console.log('SCHEME SAHAYAK — Government Scheme Eligibility Assistant');
    if (this.useVoice) {
      await this.voice.speak('Welcome to Scheme Sahayak. I will help you find government schemes you are eligible for.');
    }
    console.log('═'.repeat(60));

    const profile = {};
    for (const q of QUESTIONS) {
      let parsed = null;
      if (this.useVoice) {
        await this.voice.speak(q.en);
        console.log(`\n${q.en}`);
        console.log(q.hi);
        const heard = await this.voice.listen(8000);
        if (heard && !isNaN(q.parse(heard))) {
          parsed = q.parse(heard);
        }
      }
      if (parsed === null || parsed === undefined || isNaN(parsed)) {
        if (this.useVoice) {
          console.log('Please type your answer:');
        } else {
          console.log(`\n${q.en}`);
          console.log(q.hi);
        }
        const answer = await rlForText.question('');
        parsed = q.parse(answer);
      }
      profile[q.key] = parsed;
    }

    if (rlForText) rlForText.close();
    if (this.voice) await this.voice.dispose();

    profile.language = 'english';
    return profile;
  }

  async runWithProfile(fixedProfile) {
    const name = fixedProfile?.name || 'Demo User';
    console.log(`\n🎭 Running with profile: ${name}`);
    if (this.voice) {
      await this.voice.speak(`Running demo for ${name}`);
    }
    return {
      language: 'english',
      name: name,
      age: fixedProfile.age,
      state: fixedProfile.state,
      occupation: fixedProfile.occupation,
      income: fixedProfile.income,
      gender: fixedProfile.gender,
      need: fixedProfile.need,
    };
  }
}
