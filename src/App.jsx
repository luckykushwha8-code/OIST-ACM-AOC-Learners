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

const s = { maxWidth: 700, margin: '40px auto', padding: 20, fontFamily: 'system-ui, sans-serif' };
const card = { background: '#fff', padding: 32, borderRadius: 12, border: '1px solid #e0e0e0' };
const btn = { padding: '10px 24px', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14 };
const green = { ...btn, background: '#2e7d32', color: '#fff' };
const gray = { ...btn, background: '#e0e0e0', color: '#333' };
const disabledBtn = { ...btn, background: '#f0f0f0', color: '#ccc', cursor: 'not-allowed' };

export default function App() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({});
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [detail, setDetail] = useState(null);

  const f = fields[step];
  const val = form[f?.key] || '';

  const update = (v) => setForm(p => ({ ...p, [f.key]: v }));

  if (detail) {
    const el = detail.eligibility || {};
    return (
      <div style={s}>
        <button style={{ marginBottom: 16, ...btn, background: 'transparent' }} onClick={() => setDetail(null)}>← Back</button>
        <div style={card}>
          <h1 style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 8 }}>{detail.name}</h1>
          <p style={{ color: '#555', lineHeight: 1.6, marginBottom: 16 }}>{detail.description}</p>
          <div style={{ background: '#e8f5e9', padding: 16, borderRadius: 8, marginBottom: 16 }}>
            <strong>Benefit:</strong> {detail.benefit}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {el.minAge != null && <InfoBox label="Min Age" value={el.minAge} />}
            {el.maxAge != null && <InfoBox label="Max Age" value={el.maxAge} />}
            {el.maxAnnualIncome != null && <InfoBox label="Max Income" value={`Rs ${el.maxAnnualIncome.toLocaleString('en-IN')}`} />}
          </div>
          {detail.officialLink && (
            <a href={detail.officialLink} target="_blank" style={{ display: 'inline-block', marginTop: 16, padding: '10px 20px', background: '#2e7d32', color: '#fff', borderRadius: 8, textDecoration: 'none', fontWeight: 600 }}>
              Visit Official Site →
            </a>
          )}
        </div>
      </div>
    );
  }

  if (results) {
    return (
      <div style={s}>
        <button style={{ marginBottom: 16, ...btn, background: 'transparent' }} onClick={() => { setResults(null); setStep(0); setForm({}); }}>← Start Over</button>
        <div style={{ background: '#e8f5e9', padding: 20, borderRadius: 12, textAlign: 'center', marginBottom: 24 }}>
          <h2 style={{ fontSize: 22, marginBottom: 4 }}>{form.name}, we found {results.counts.matched} schemes for you!</h2>
          <p style={{ color: '#2e7d32', fontWeight: 500 }}>Checked {results.totalSchemes} schemes</p>
        </div>
        <div style={{ display: 'grid', gap: 12 }}>
          {results.matched.map(s => (
            <div key={s.scheme.id} onClick={() => openDetail(s.scheme.id)}
              style={{ background: '#fff', padding: 16, borderRadius: 8, border: '1px solid #e0e0e0', cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: 16 }}>{s.scheme.name}</strong>
                <span style={{ background: '#e8f5e9', padding: '2px 10px', borderRadius: 12, fontSize: 12, fontWeight: 600 }}>{s.score}</span>
              </div>
              <p style={{ color: '#666', fontSize: 14, marginTop: 4, lineHeight: 1.4 }}>{(s.scheme.description || '').substring(0, 200)}...</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div style={s}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 'bold', marginBottom: 4 }}>Scheme Sahayak</h1>
        <p style={{ color: '#666' }}>Find government schemes you're eligible for</p>
      </div>
      <div style={card}>
        <div style={{ height: 4, background: '#e0e0e0', borderRadius: 2, marginBottom: 24 }}>
          <div style={{ height: 4, background: '#2e7d32', borderRadius: 2, width: `${((step + 1) / fields.length) * 100}%`, transition: 'width 0.3s' }} />
        </div>
        <p style={{ fontSize: 12, color: '#999', marginBottom: 16, textAlign: 'center' }}>Question {step + 1} of {fields.length}</p>
        <h2 style={{ fontSize: 20, marginBottom: 20, textAlign: 'center' }}>{f.label}</h2>

        {f.type === 'select' ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {f.options.map(o => (
              <button key={o} onClick={() => update(o)}
                style={{ padding: 12, borderRadius: 8, border: val === o ? '2px solid #2e7d32' : '2px solid #e0e0e0', background: val === o ? '#e8f5e9' : '#fff', cursor: 'pointer', textTransform: 'capitalize', fontSize: 14 }}>
                {o}
              </button>
            ))}
          </div>
        ) : (
          <input type={f.type} value={val} onChange={e => update(e.target.value)} onKeyDown={e => e.key === 'Enter' && canProceed() && (step < fields.length - 1 ? setStep(step + 1) : submit())}
            placeholder={`Enter your ${f.key}`}
            style={{ width: '100%', padding: 12, border: '2px solid #e0e0e0', borderRadius: 8, fontSize: 16, boxSizing: 'border-box', outline: 'none' }} autoFocus />
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24 }}>
          <button onClick={() => step > 0 && setStep(step - 1)} disabled={step === 0}
            style={step === 0 ? disabledBtn : gray}>← Previous</button>
          {step < fields.length - 1 ? (
            <button onClick={() => canProceed() && setStep(step + 1)} disabled={!canProceed()}
              style={canProceed() ? green : disabledBtn}>Next →</button>
          ) : (
            <button onClick={submit} disabled={!canProceed() || loading}
              style={canProceed() && !loading ? green : disabledBtn}>{loading ? 'Finding Schemes...' : 'Find Schemes →'}</button>
          )}
        </div>
      </div>
    </div>
  );

  function canProceed() {
    if (f.type === 'select') return val;
    if (f.type === 'number') return val.trim() !== '' && Number(val) > 0;
    return val.trim() !== '';
  }

  async function submit() {
    setLoading(true);
    const res = await matchSchemes({
      name: form.name || 'User',
      age: Number(form.age),
      state: form.state,
      occupation: form.occupation,
      income: Number(form.income),
      gender: form.gender,
      need: form.need,
    });
    setResults(res);
    setLoading(false);
  }

  async function openDetail(id) {
    const { scheme } = await getScheme(id);
    setDetail(scheme);
  }
}

function InfoBox({ label, value }) {
  return (
    <div style={{ background: '#f5f5f5', padding: 12, borderRadius: 8 }}>
      <p style={{ fontSize: 12, color: '#888', marginBottom: 2 }}>{label}</p>
      <p style={{ fontWeight: 'bold' }}>{value}</p>
    </div>
  );
}
