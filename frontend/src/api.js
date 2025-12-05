// small wrapper to call backend API
export async function fetchWeather(city) {
const res = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
if (!res.ok) {
const body = await res.json().catch(() => ({}));
throw new Error(body.message || 'City not found');
}
return res.json();
}


export async function fetchHistory(limit = 30) {
const res = await fetch(`/api/weather?limit=${limit}`);
if (!res.ok) return [];
return res.json();
}