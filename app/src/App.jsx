import { useState } from 'react';
import { matchSchemes, getScheme } from './api';

const fields = [
  { key: 'name', label: 'Name', type: 'text' },
  { key: 'age', label: 'Age', type: 'number' },
  { key: 'state', label: 'State', type: 'text' },
  { key: 'occupation', label: 'Occupation', type: 'text' },
  { key: 'income', label: 'Annual Income (Rs)', type: 'number' },
  { key: 'gender', label: 'Gender', type: 'select', options: ['male', 'female', 'other'] },
  { key: 'need', label: 'I need help with', type: 'select', options: ['education', 'health', 'farming', 'housing', 'business', 'pension', 'employment'] },
];

function App() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({});
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [detail, setDetail] = useState(null);

  const f = fields[step];
  const val = form[f?.key] || '';

  const update = (v) => setForm(p => ({ ...p, [f.key]: v }));

  const next = () => step < fields.length - 1 && setStep(step + 1);
  const prev = () => step > 0 && setStep(step - 1);

  const submit = async () => {
    setLoading(true);
    const res = await matchSchemes({
      name: form.name || 'User', age: Number(form.age), state: form.state,
      occupation: form.occupation, income: Number(form.income),
      gender: form.gender, need: form.need,
    });
    setResults(res);
    setLoading(false);
  };

  const openDetail = async (id) => {
    const { scheme } = await getScheme(id);
    setDetail(scheme);
  };

  if (detail) {
    const el = detail.eligibility || {};
    return (
      <div style={{ maxWidth: 700, margin: '40px auto', padding: 20 }}>
        <button onClick={() => setDetail(null)} style={{ marginBottom: 16, cursor: 'pointer' }}>← Back</button>
        <h1 style={{ fontSize: 24, fontWeight: 'bold' }}>{detail.name}</h1>
        <p style={{ marginTop: 8, color: '#555' }}>{detail.description}</p>
        <div style={{ background: '#e8f5e9', padding: 16, borderRadius: 8, marginTop: 16 }}>
          <strong>Benefit:</strong> {detail.benefit}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 16 }}>
          {el.minAge != null && <Box label="Min Age" value={el.minAge} />}
          {el.maxAge != null && <Box label="Max Age" value={el.maxAge} />}
          {el.maxAnnualIncome != null && <Box label="Max Income" value={`Rs ${el.maxAnnualIncome.toLocaleString('en-IN')}`} />}
        </div>
        {detail.officialLink && (
          <a href={detail.officialLink} target="_blank" style={{ display: 'inline-block', marginTop: 16, padding: '10px 20px', background: '#2e7d32', color: '#fff', borderRadius: 8, textDecoration: 'none' }}>
            Visit Official Site →
          </a>
        )}
      </div>
    );
  }

  if (results) {
    return (
      <div style={{ maxWidth: 800, margin: '40px auto', padding: 20 }}>
        <button onClick={() => { setResults(null); setStep(0); setForm({}); }} style={{ marginBottom: 16, cursor: 'pointer' }}>← Start Over</button>
        <div style={{ background: '#e8f5e9', padding: 16, borderRadius: 8, textAlign: 'center', marginBottom: 24 }}>
          <h2 style={{ fontSize: 20 }}>{form.name || 'User'}, we found {results.counts.matched} schemes for you!</h2>
          <p style={{ color: '#2e7d32' }}>Checked {results.totalSchemes} schemes</p>
        </div>
        <div style={{ display: 'grid', gap: 12 }}>
          {results.matched.map(s => (
            <div key={s.scheme.id} onClick={() => openDetail(s.scheme.id)}
              style={{ background: '#fff', padding: 16, borderRadius: 8, border: '1px solid #e0e0e0', cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <strong>{s.scheme.name}</strong>
                <span style={{ background: '#e8f5e9', padding: '2px 8px', borderRadius: 4, fontSize: 12 }}>{s.score}</span>
              </div>
              <p style={{ color: '#666', fontSize: 14, marginTop: 4 }}>{(s.scheme.description || '').substring(0, 150)}...</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const canProceed = f.type === 'select' ? val : val.trim() !== '' && (f.type !== 'number' || Number(val) > 0);

  return (
    <div style={{ maxWidth: 500, margin: '60px auto', padding: 20, textAlign: 'center' }}>
      <h1 style={{ fontSize: 28, fontWeight: 'bold', marginBottom: 4 }}>Scheme Sahayak</h1>
      <p style={{ color: '#666', marginBottom: 32 }}>Find government schemes you're eligible for</p>

      <div style={{ background: '#fff', padding: 32, borderRadius: 12, border: '1px solid #e0e0e0' }}>
        <div style={{ height: 4, background: '#e0e0e0', borderRadius: 2, marginBottom: 24 }}>
          <div style={{ height: 4, background: '#2e7d32', borderRadius: 2, width: `${((step + 1) / fields.length) * 100}%`, transition: 'width 0.3s' }} />
        </div>
        <p style={{ fontSize: 12, color: '#999', marginBottom: 16 }}>Question {step + 1} of {fields.length}</p>
        <h2 style={{ fontSize: 20, marginBottom: 20 }}>{f.label}</h2>

        {f.type === 'select' ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {f.options.map(o => (
              <button key={o} onClick={() => update(o)}
                style={{ padding: 12, borderRadius: 8, border: val === o ? '2px solid #2e7d32' : '2px solid #e0e0e0', background: val === o ? '#e8f5e9' : '#fff', cursor: 'pointer', textTransform: 'capitalize' }}>
                {o}
              </button>
            ))}
          </div>
        ) : (
          <input type={f.type} value={val} onChange={e => update(e.target.value)} onKeyDown={e => e.key === 'Enter' && canProceed && (step < fields.length - 1 ? next() : submit())}
            placeholder={`Enter your ${f.key}`}
            style={{ width: '100%', padding: 12, border: '2px solid #e0e0e0', borderRadius: 8, fontSize: 16, boxSizing: 'border-box' }} autoFocus />
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24 }}>
          <button onClick={prev} disabled={step === 0}
            style={{ padding: '10px 24px', borderRadius: 8, border: 'none', background: step === 0 ? '#f0f0f0' : '#e0e0e0', cursor: step === 0 ? 'not-allowed' : 'pointer', color: step === 0 ? '#ccc' : '#333' }}>
            ← Previous
          </button>
          {step < fields.length - 1 ? (
            <button onClick={next} disabled={!canProceed}
              style={{ padding: '10px 24px', borderRadius: 8, border: 'none', background: canProceed ? '#2e7d32' : '#e0e0e0', color: canProceed ? '#fff' : '#ccc', cursor: canProceed ? 'pointer' : 'not-allowed' }}>
              Next →
            </button>
          ) : (
            <button onClick={submit} disabled={!canProceed || loading}
              style={{ padding: '10px 24px', borderRadius: 8, border: 'none', background: canProceed && !loading ? '#2e7d32' : '#e0e0e0', color: canProceed && !loading ? '#fff' : '#ccc', cursor: canProceed && !loading ? 'pointer' : 'not-allowed' }}>
              {loading ? 'Finding Schemes...' : 'Find Schemes →'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Box({ label, value }) {
  return (
    <div style={{ background: '#f5f5f5', padding: 12, borderRadius: 8 }}>
      <p style={{ fontSize: 12, color: '#888' }}>{label}</p>
      <p style={{ fontWeight: 'bold' }}>{value}</p>
    </div>
  );
}

export default App;
