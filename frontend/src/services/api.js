const BASE_URL = 'http://localhost:4000/api';

export async function fetchChecklist(payload) {
  const response = await fetch(`${BASE_URL}/checklist/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await response.json();
  return data.checklist || [];
}
