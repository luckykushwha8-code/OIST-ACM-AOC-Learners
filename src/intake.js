import readline from 'readline';
import { createInterface } from 'readline/promises';

const QUESTIONS = {
  lang: {
    text: 'Which language do you prefer? (English / Hindi / हिंदी): ',
    field: 'language',
    parse: v => v.trim().toLowerCase().includes('hin') || v.trim() === 'हिंदी' ? 'hindi' : 'english',
  },
  name: {
    text: 'What is your name? / आपका नाम क्या है?: ',
    field: 'name',
    parse: v => v.trim(),
  },
  age: {
    text: 'What is your age? / आपकी उम्र क्या है?: ',
    field: 'age',
    parse: v => parseInt(v.trim(), 10),
  },
  state: {
    text: 'Which state do you live in? / आप किस राज्य में रहते हैं? (e.g., Uttar Pradesh, Maharashtra, Kerala, Tamil Nadu, Karnataka, Andhra Pradesh, Madhya Pradesh, or All India): ',
    field: 'state',
    parse: v => v.trim(),
  },
  occupation: {
    text: 'What is your occupation? / आपका व्यवसाय क्या है? (farmer/kisan, student, laborer/mazdoor, self-employed/business, unemployed/bekar, employed/naukri): ',
    field: 'occupation',
    parse: v => {
      const val = v.trim().toLowerCase();
      if (['farmer', 'kisan', 'farming', 'kheti'].some(k => val.includes(k))) return 'farmer';
      if (['student', 'padhne', 'college', 'school'].some(k => val.includes(k))) return 'student';
      if (['laborer', 'mazdoor', 'labour', 'worker'].some(k => val.includes(k))) return 'laborer';
      if (['self', 'business', 'vyapar', 'shop'].some(k => val.includes(k))) return 'self-employed';
      if (['unemployed', 'bekar', 'no job', 'jobless'].some(k => val.includes(k))) return 'unemployed';
      if (['employed', 'naukri', 'job', 'service'].some(k => val.includes(k))) return 'employed';
      return val;
    },
  },
  income: {
    text: 'What is your approximate annual household income? / आपकी वार्षिक पारिवारिक आय लगभग कितनी है? (in rupees / रुपये में, e.g., 50000, 200000, 500000): ',
    field: 'income',
    parse: v => parseInt(v.trim().replace(/[^0-9]/g, ''), 10) || 0,
  },
  gender: {
    text: 'What is your gender? / आपका लिंग क्या है? (male/purush, female/mahila): ',
    field: 'gender',
    parse: v => {
      const val = v.trim().toLowerCase();
      if (['female', 'mahila', 'woman', 'women', 'girl', 'ladki'].some(k => val.includes(k))) return 'female';
      return 'male';
    },
  },
  need: {
    text: 'What are you looking for? / आप क्या ढूंढ रहे हैं? (education/padhai, health/swasthya, business/vyapar, farming/kheti, housing/makan, pension, employment/rozgar): ',
    field: 'need',
    parse: v => {
      const val = v.trim().toLowerCase();
      if (['education', 'padhai', 'padhne', 'scholarship', 'school', 'college'].some(k => val.includes(k))) return 'education';
      if (['health', 'swasthya', 'medical', 'hospital', 'insurance', 'bima'].some(k => val.includes(k))) return 'health';
      if (['business', 'vyapar', 'loan', 'karobaar', 'enterprise'].some(k => val.includes(k))) return 'business';
      if (['farming', 'kheti', 'kisan', 'farmer', 'agriculture', 'crop'].some(k => val.includes(k))) return 'farming';
      if (['housing', 'makan', 'ghar', 'house', 'awas'].some(k => val.includes(k))) return 'housing';
      if (['pension', 'vridha', 'old age'].some(k => val.includes(k))) return 'pension';
      if (['employment', 'rozgar', 'naukri', 'job', 'skill', 'training'].some(k => val.includes(k))) return 'employment';
      return val;
    },
  },
};

export class IntakeAgent {
  constructor() {
    this.rl = null;
  }

  createInterface() {
    this.rl = createInterface({
      input: process.stdin,
      output: process.stdout,
    });
  }

  async run() {
    this.createInterface();
    console.log('\n=== Scheme Sahayak - Government Scheme Eligibility Assistant ===');
    console.log('=== Answer these questions to find schemes you qualify for ===\n');

    const profile = {};
    for (const [key, q] of Object.entries(QUESTIONS)) {
      let valid = false;
      while (!valid) {
        const answer = await this.rl.question(q.text);
        const parsed = q.parse(answer);
        if (key === 'age' && (isNaN(parsed) || parsed < 0)) {
          console.log('Please enter a valid age / कृपया सही उम्र दर्ज करें');
        } else if (key === 'income' && (isNaN(parsed) || parsed < 0)) {
          console.log('Please enter a valid income / कृपया सही आय दर्ज करें');
        } else {
          profile[q.field] = parsed;
          valid = true;
        }
      }
    }

    this.rl.close();
    return profile;
  }

  async runWithProfile(fixedProfile) {
    if (fixedProfile) {
      console.log('\n=== Scheme Sahayak - Running with demo profile ===');
      return {
        language: 'english',
        name: fixedProfile.name || 'Demo User',
        age: fixedProfile.age,
        state: fixedProfile.state,
        occupation: fixedProfile.occupation,
        income: fixedProfile.income,
        gender: fixedProfile.gender,
        need: fixedProfile.need,
      };
    }
    return this.run();
  }
}
