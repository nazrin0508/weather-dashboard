import React, { useState } from "react";

export default function WeatherSearch({ onResult }) {
  const [city, setCity] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function search(e) {
    e.preventDefault();
    setErr("");

    if (!city.trim()) return setErr("Please enter a city name");

    setLoading(true);

    try {
      const res = await fetch(`/weather/${city}`);
      const data = await res.json();

      if (res.ok) {
        onResult(data);
        setCity("");
      } else {
        setErr(data.error || "Search failed");
      }
    } catch (err) {
      setErr("Network error");
    }

    setLoading(false);
  }

  return (
    <form onSubmit={search} className="search-form">
      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city (e.g. Delhi)"
      />
      <button type="submit" disabled={loading}>
        {loading ? "Searching..." : "Search"}
      </button>
      {err && <p className="error">{err}</p>}
    </form>
  );
}
