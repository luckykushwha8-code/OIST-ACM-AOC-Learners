import { useLocation, useParams, useNavigate, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ArrowLeft, ExternalLink, FileText, CheckCircle, BookOpen } from 'lucide-react';
import { getSchemeById } from '../../../services/sahayak/sahayakService';

const SahayakExplain = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [scheme, setScheme] = useState(location.state?.scheme || null);
  const [loading, setLoading] = useState(!scheme);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!scheme && id) {
      getSchemeById(id)
        .then(data => setScheme(data.scheme))
        .catch(() => setError('Scheme not found'))
        .finally(() => setLoading(false));
    }
  }, [id, scheme]);

  if (loading) {
    return (
      <div className="bg-gray-100 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#74B83E]"></div>
          <p className="mt-2 text-gray-600">Loading scheme details...</p>
        </div>
      </div>
    );
  }

  if (error || !scheme) {
    return (
      <div className="bg-gray-100 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">{error || 'Scheme not found'}</p>
          <Link to="/sahayak/results" className="bg-[#74B83E] text-white px-6 py-2.5 rounded-lg hover:bg-[#629a33]">
            Back to Results
          </Link>
        </div>
      </div>
    );
  }

  const el = scheme.eligibility || {};

  return (
    <div className="bg-gray-100 min-h-screen">
      <section className="container mx-auto py-12 px-4 max-w-4xl">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6">
          <ArrowLeft size={20} /> Back
        </button>

        <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{scheme.name}</h1>
            <div className="flex flex-wrap gap-2">
              {scheme.category?.map((cat, i) => (
                <span key={i} className="bg-green-50 text-[#74B83E] text-sm px-3 py-1 rounded-full">{cat}</span>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <BookOpen size={20} className="text-[#74B83E]" /> About this Scheme
            </h2>
            <p className="text-gray-700 leading-relaxed">{scheme.description}</p>
          </div>

          {scheme.benefit && (
            <div className="mb-8 bg-green-50 rounded-lg p-6 border border-green-100">
              <h2 className="text-xl font-semibold text-green-800 mb-2 flex items-center gap-2">
                <CheckCircle size={20} /> Key Benefit
              </h2>
              <p className="text-green-700">{scheme.benefit}</p>
            </div>
          )}

          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <FileText size={20} className="text-[#74B83E]" /> Eligibility Criteria
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {el.minAge !== null && (
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                  <p className="text-sm text-gray-500">Minimum Age</p>
                  <p className="text-lg font-semibold text-gray-800">{el.minAge} years</p>
                </div>
              )}
              {el.maxAge !== null && (
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                  <p className="text-sm text-gray-500">Maximum Age</p>
                  <p className="text-lg font-semibold text-gray-800">{el.maxAge} years</p>
                </div>
              )}
              {el.maxAnnualIncome !== null && (
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                  <p className="text-sm text-gray-500">Max Annual Income</p>
                  <p className="text-lg font-semibold text-gray-800">₹{el.maxAnnualIncome.toLocaleString('en-IN')}</p>
                </div>
              )}
              {el.occupations?.length > 0 && (
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                  <p className="text-sm text-gray-500">Target Occupations</p>
                  <p className="text-lg font-semibold text-gray-800 capitalize">{el.occupations.join(', ')}</p>
                </div>
              )}
              {el.genders?.length > 0 && el.genders.length < 3 && (
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                  <p className="text-sm text-gray-500">Gender</p>
                  <p className="text-lg font-semibold text-gray-800 capitalize">{el.genders.join(', ')}</p>
                </div>
              )}
              {el.states && !el.states.includes('All') && (
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                  <p className="text-sm text-gray-500">Applicable States</p>
                  <p className="text-lg font-semibold text-gray-800">{el.states.join(', ')}</p>
                </div>
              )}
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                <p className="text-sm text-gray-500">Type</p>
                <p className="text-lg font-semibold text-gray-800">{el.states?.includes('All') ? 'Central (All India)' : 'State-specific'}</p>
              </div>
            </div>
            {(el.isWomen || el.isBPL || el.isRural || el.isSenior || el.isStudent || el.isFarmer) && (
              <div className="flex flex-wrap gap-2 mt-4">
                {el.isWomen && <span className="bg-pink-50 text-pink-600 text-sm px-3 py-1 rounded-full">Women-specific</span>}
                {el.isBPL && <span className="bg-red-50 text-red-600 text-sm px-3 py-1 rounded-full">BPL</span>}
                {el.isRural && <span className="bg-amber-50 text-amber-600 text-sm px-3 py-1 rounded-full">Rural</span>}
                {el.isSenior && <span className="bg-purple-50 text-purple-600 text-sm px-3 py-1 rounded-full">Senior</span>}
                {el.isStudent && <span className="bg-blue-50 text-blue-600 text-sm px-3 py-1 rounded-full">Student</span>}
                {el.isFarmer && <span className="bg-green-50 text-green-600 text-sm px-3 py-1 rounded-full">Farmer</span>}
              </div>
            )}
          </div>

          {scheme.documents?.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Documents Required</h2>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                {scheme.documents.map((doc, i) => <li key={i}>{doc}</li>)}
              </ul>
            </div>
          )}

          {scheme.applicationProcess && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">How to Apply</h2>
              <p className="text-gray-700">{scheme.applicationProcess}</p>
            </div>
          )}

          {scheme.officialLink && (
            <div className="border-t border-gray-100 pt-6">
              <a
                href={scheme.officialLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#74B83E] text-white px-6 py-3 rounded-lg hover:bg-[#629a33] transition-colors"
              >
                <ExternalLink size={20} /> Visit Official Website
              </a>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default SahayakExplain;
