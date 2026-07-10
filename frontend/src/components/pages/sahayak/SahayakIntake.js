import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Bot, User, MapPin, Hash, Briefcase, IndianRupee, Users, Target } from 'lucide-react';
import { matchSchemes } from '../../../services/sahayak/sahayakService';

const questions = [
  { key: 'name', label: 'What is your name?', icon: User, placeholder: 'e.g. Rajesh Kumar' },
  { key: 'age', label: 'What is your age?', icon: Hash, type: 'number', placeholder: 'e.g. 30' },
  { key: 'state', label: 'Which state do you live in?', icon: MapPin, placeholder: 'e.g. Maharashtra, Uttar Pradesh' },
  { key: 'occupation', label: 'What is your occupation?', icon: Briefcase, placeholder: 'e.g. farmer, student, teacher, businessman' },
  { key: 'income', label: 'What is your annual income (in ₹)?', icon: IndianRupee, type: 'number', placeholder: 'e.g. 500000' },
  { key: 'gender', label: 'What is your gender?', icon: Users, type: 'select', options: ['male', 'female', 'other'] },
  { key: 'need', label: 'What do you need help with?', icon: Target, type: 'select', options: ['education', 'health', 'farming', 'housing', 'business', 'pension', 'employment'] },
];

const SahayakIntake = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({ name: '', age: '', state: '', occupation: '', income: '', gender: '', need: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const q = questions[step];

  const handleChange = (value) => {
    setAnswers(prev => ({ ...prev, [q.key]: value }));
  };

  const canProceed = () => {
    const val = answers[q.key];
    if (q.type === 'number') return val !== '' && Number(val) > 0;
    return val !== '';
  };

  const handleNext = () => {
    if (step < questions.length - 1) {
      setStep(step + 1);
    }
  };

  const handlePrev = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    try {
      const profile = {
        name: answers.name,
        age: Number(answers.age),
        state: answers.state,
        occupation: answers.occupation,
        income: Number(answers.income),
        gender: answers.gender,
        need: answers.need,
      };
      const results = await matchSchemes(profile);
      navigate('/sahayak/results', { state: { results, profile } });
    } catch (err) {
      setError('Failed to get recommendations. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const progress = ((step + 1) / questions.length) * 100;

  return (
    <div className="bg-gray-100 min-h-screen">
      <section className="container mx-auto py-12 px-4 max-w-2xl">
        <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
          <div className="bg-[#74B83E] h-2 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>

        <div className="text-center mb-8">
          <Bot size={48} className="text-[#74B83E] mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-800">Scheme Sahayak</h1>
          <p className="text-gray-600 mt-2">Answer a few questions to find schemes for you</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
          {error && (
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded">
              <p>{error}</p>
            </div>
          )}

          <p className="text-sm text-gray-500 mb-4">Question {step + 1} of {questions.length}</p>

          <div className="flex items-start gap-4 mb-6">
            <div className="bg-green-50 p-3 rounded-full">
              <q.icon size={24} className="text-[#74B83E]" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">{q.label}</h2>
              {q.type === 'select' ? (
                <div className="grid grid-cols-2 gap-3">
                  {q.options.map(opt => (
                    <button
                      key={opt}
                      onClick={() => handleChange(opt)}
                      className={`p-3 rounded-lg border-2 text-center capitalize transition-all ${
                        answers[q.key] === opt
                          ? 'border-[#74B83E] bg-green-50 text-[#74B83E] font-semibold'
                          : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              ) : (
                <input
                  type={q.type || 'text'}
                  value={answers[q.key]}
                  onChange={(e) => handleChange(e.target.value)}
                  placeholder={q.placeholder}
                  onKeyDown={(e) => e.key === 'Enter' && canProceed() && (step < questions.length - 1 ? handleNext() : handleSubmit())}
                  className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-[#74B83E] focus:outline-none text-lg"
                  autoFocus
                />
              )}
            </div>
          </div>

          <div className="flex justify-between mt-8">
            <button
              onClick={handlePrev}
              disabled={step === 0}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg transition-all ${
                step === 0 ? 'text-gray-400 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <ArrowLeft size={20} /> Previous
            </button>

            {step < questions.length - 1 ? (
              <button
                onClick={handleNext}
                disabled={!canProceed()}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-lg transition-all ${
                  canProceed()
                    ? 'bg-[#74B83E] text-white hover:bg-[#629a33]'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                Next <ArrowRight size={20} />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!canProceed() || loading}
                className={`flex items-center gap-2 px-8 py-2.5 rounded-lg transition-all ${
                  canProceed() && !loading
                    ? 'bg-[#74B83E] text-white hover:bg-[#629a33]'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white" />
                    Finding Schemes...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Find Schemes <ArrowRight size={20} />
                  </span>
                )}
              </button>
            )}
          </div>
        </div>

        {Object.values(answers).some(v => v) && (
          <div className="mt-6 bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <p className="text-sm text-gray-500 mb-3">Your profile so far:</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              {answers.name && <span className="bg-gray-100 px-3 py-1.5 rounded-full">👤 {answers.name}</span>}
              {answers.age && <span className="bg-gray-100 px-3 py-1.5 rounded-full">🎂 {answers.age} yrs</span>}
              {answers.state && <span className="bg-gray-100 px-3 py-1.5 rounded-full">📍 {answers.state}</span>}
              {answers.occupation && <span className="bg-gray-100 px-3 py-1.5 rounded-full">💼 {answers.occupation}</span>}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default SahayakIntake;
