const API = import.meta.env.VITE_API_URL || '/api/sahayak';

export async function matchSchemes(profile) {
  const res = await fetch(`${API}/match`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(profile),
  });
  return res.json();
}

export async function getScheme(id) {
  const res = await fetch(`${API}/scheme/${id}`);
  return res.json();
}
