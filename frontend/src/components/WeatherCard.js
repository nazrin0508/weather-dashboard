import React from "react";

export default function WeatherCard({ weather }) {
  if (!weather) return null;

  return (
    <div className="card">
      <h3>{weather.city}</h3>
      <p>🌡 Temperature: {weather.temperature}°C</p>
      <p>💧 Humidity: {weather.humidity}%</p>
      <p>🌬 Wind: {weather.wind} m/s</p>
      <p>☁ Condition: {weather.condition}</p>
    </div>
  );
}
