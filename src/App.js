import React, { useState, useEffect } from "react";
import "./App.css";

const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

function App() {
  const [city, setCity] = useState("Delhi");
  const [search, setSearch] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const cities = [
    "Delhi",
    "Mumbai",
    "Chennai",
    "Bangalore",
    "Kolkata",
    "Hyderabad",
    "Pune",
    "Ahmedabad",
    "Jaipur",
    "Chandigarh",
    "Lucknow",
    "Indore",
    "Bhopal",
    "Patna",
    "Ranchi",
    "Bhubaneswar",
    "Visakhapatnam",
    "Vijayawada",
    "Coimbatore",
    "Madurai",
    "Trichy",
    "Salem",
    "Erode",
    "Tiruppur",
    "Kochi",
    "Trivandrum",
    "Thrissur",
    "Mangaluru",
    "Udupi"
  ];

  useEffect(() => {
    fetchWeather();
  }, [city]);

  const fetchWeather = async () => {
    try {
      setError("");
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    }
  };

  return (
    <div className="app">
      <h1>🌦️ Weather Dashboard</h1>

      {/* Searchable Dropdown */}
      <div className="dropdown">
        <input
          type="text"
          placeholder="Search city..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {search && (
          <div className="dropdown-list">
            {cities
              .filter((c) =>
                c.toLowerCase().includes(search.toLowerCase())
              )
              .map((c) => (
                <div
                  key={c}
                  className="dropdown-item"
                  onClick={() => {
                    setCity(c);
                    setSearch("");
                  }}
                >
                  {c}
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && <p className="error">{error}</p>}

      {/* Weather Card */}
      {weather && (
        <div className="weather-card">
          <h2>{weather.name}</h2>
          <p>🌡️ Temperature: {weather.main.temp} °C</p>
          <p>☁️ Condition: {weather.weather[0].main}</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
          <p>🌬️ Wind Speed: {weather.wind.speed} m/s</p>
        </div>
      )}
    </div>
  );
}

export default App;
