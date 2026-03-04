import React, { useEffect, useState } from 'react';
import { fetchWeather, fetchCoordinates } from '../api';

export default function User() {
  const [city, setCity] = useState('Tokyo');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadWeatherForCity = (cityName) => {
    setLoading(true);
    setError('');
    fetchCoordinates(cityName)
      .then(({ latitude, longitude }) => fetchWeather(latitude, longitude))
      .then((data) => {
        if (data && data.current_weather) {
          setWeather(data.current_weather);
        } else {
          throw new Error('Weather data missing');
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadWeatherForCity(city);
  }, []);

  if (loading) return <div className="container">Loading weather...</div>;
  if (error) return <div className="container text-danger">{error}</div>;

  return (
    <div className="container">
      <h2>Current Weather</h2>
      <form
        className="row g-3 mb-4 justify-content-center"
        onSubmit={(e) => {
          e.preventDefault();
          loadWeatherForCity(city);
        }}
      >
        <div className="col-auto">
          <input
            type="text"
            className="form-control"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name"
          />
        </div>
        <div className="col-auto">
          <button type="submit" className="btn btn-primary mb-3">
            Lookup
          </button>
        </div>
      </form>

      {weather && (
        <div className="card mx-auto">
          <div className="card-body text-center">
            <h5 className="card-title">Temperature in {city}</h5>
            <p className="display-4">{weather.temperature}°C</p>
            <p className="card-text text-muted">
              wind {weather.windspeed} km/h, direction {weather.winddirection}°
            </p>
            <p className="card-text">
              time: {new Date(weather.time).toLocaleString()}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
