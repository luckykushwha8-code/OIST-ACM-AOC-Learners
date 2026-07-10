import { useLocation, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, HelpCircle, Target, Info } from 'lucide-react';

const SahayakResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { results, profile } = location.state || {};

  if (!results) {
    return (
      <div className="bg-gray-100 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <HelpCircle size={64} className="text-gray-400 mx-auto mb-4" />
          <p className="text-xl text-gray-600 mb-4">No results found. Please complete the intake first.</p>
          <Link to="/sahayak" className="bg-[#74B83E] text-white px-6 py-2.5 rounded-lg hover:bg-[#629a33]">
            Start Scheme Sahayak
          </Link>
        </div>
      </div>
    );
  }

  const { matched, maybe, counts } = results;

  return (
    <div className="bg-gray-100 min-h-screen">
      <section className="container mx-auto py-12 px-4 max-w-5xl">
        <button onClick={() => navigate('/sahayak')} className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6">
          <ArrowLeft size={20} /> Back to questions
        </button>

        <div className="text-center mb-8">
          <Target size={48} className="text-[#74B83E] mx-auto mb-4" />
          {profile?.name && <h1 className="text-3xl font-bold text-gray-800">{profile.name}, here are your results</h1>}
          {!profile?.name && <h1 className="text-3xl font-bold text-gray-800">Your Matching Results</h1>}
          <p className="text-gray-600 mt-2">
            Checked <strong>{results.totalSchemes}</strong> schemes — found <strong className="text-[#74B83E]">{counts.matched}</strong> you may be eligible for
          </p>
        </div>

        {profile && (
          <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100 mb-8 flex flex-wrap gap-3 justify-center">
            {profile.name && <span className="bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-sm">👤 {profile.name}</span>}
            {profile.age && <span className="bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-sm">🎂 {profile.age} years</span>}
            {profile.state && <span className="bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-sm">📍 {profile.state}</span>}
            {profile.occupation && <span className="bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-sm">💼 {profile.occupation}</span>}
            {profile.income && <span className="bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-sm">💰 ₹{Number(profile.income).toLocaleString('en-IN')}/yr</span>}
            {profile.gender && <span className="bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-sm">⚤ {profile.gender}</span>}
            {profile.need && <span className="bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-sm">🎯 {profile.need}</span>}
          </div>
        )}

        {matched.length > 0 && (
          <>
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
              <CheckCircle size={24} className="text-[#74B83E]" /> Eligible Schemes ({matched.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {matched.map(({ scheme, score, reasons }) => (
                <Link to={`/sahayak/explain/${scheme.id}`} key={scheme.id} state={{ scheme, profile }}>
                  <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all p-6 border border-gray-100 h-full flex flex-col">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-bold text-gray-800 flex-1">{scheme.name}</h3>
                      <span className="bg-green-50 text-[#74B83E] text-xs font-semibold px-2.5 py-1 rounded-full ml-2 whitespace-nowrap">
                        Score: {score}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{scheme.description}</p>
                    <p className="text-sm font-medium text-[#74B83E] mb-2">{scheme.benefit?.substring(0, 100)}...</p>
                    <div className="flex flex-wrap gap-1.5 mt-auto">
                      {scheme.category?.slice(0, 3).map((cat, i) => (
                        <span key={i} className="bg-blue-50 text-blue-600 text-xs px-2 py-0.5 rounded-full">{cat}</span>
                      ))}
                    </div>
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <span className="text-xs text-gray-400">{reasons?.length || 0} matching criteria</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}

        {maybe.length > 0 && (
          <>
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
              <Info size={24} className="text-amber-500" /> Partial matches ({maybe.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {maybe.map(({ scheme, score, mismatches }) => (
                <div key={scheme.id} className="bg-white rounded-xl shadow-sm p-6 border border-amber-100 opacity-80">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-bold text-gray-700 flex-1">{scheme.name}</h3>
                    <span className="bg-amber-50 text-amber-600 text-xs font-semibold px-2.5 py-1 rounded-full ml-2 whitespace-nowrap">
                      Score: {score}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mb-2 line-clamp-2">{scheme.description}</p>
                  {mismatches.length > 0 && (
                    <div className="mt-2">
                      <p className="text-xs text-red-500 font-medium mb-1">Why not eligible:</p>
                      <ul className="text-xs text-red-400 list-disc list-inside">
                        {mismatches.slice(0, 2).map((m, i) => <li key={i}>{m}</li>)}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}

        {matched.length === 0 && maybe.length === 0 && (
          <div className="text-center py-12">
            <HelpCircle size={64} className="text-gray-400 mx-auto mb-4" />
            <p className="text-xl text-gray-600">No schemes matched your profile. Try different details.</p>
            <Link to="/sahayak" className="inline-block mt-4 bg-[#74B83E] text-white px-6 py-2.5 rounded-lg hover:bg-[#629a33]">
              Try Again
            </Link>
          </div>
        )}
      </section>
    </div>
  );
};

export default SahayakResults;
