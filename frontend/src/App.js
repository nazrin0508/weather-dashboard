import React, { useEffect, useState } from 'react';
import WeatherSearch from './components/WeatherSearch';
import WeatherCard from './components/WeatherCard';
import HistoryList from './components/SearchHistory'; 

export default function App() {
  const [weather, setWeather] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  async function loadHistory() {
    try {
      const res = await fetch('/weather');
      if (!res.ok) return setHistory([]);
      const data = await res.json();
      setHistory(data);
    } catch (e) {
      console.warn('Failed to load history', e);
    }
  }

  return (
    <div className="container">
      <h1>Weather Dashboard</h1>

      <WeatherSearch
        onResult={(data) => {
          setWeather(data);
          loadHistory();
        }}
      />

      {weather && <WeatherCard weather={weather} />}

      <HistoryList history={history} /> {/* <-- MAKE SURE THIS LINE IS PRESENT */}
    </div>
  );
}
