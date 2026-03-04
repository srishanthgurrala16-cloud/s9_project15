// src/api.js
// simple "API" layer: in a real app this would call a server

export function loginAPI(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username === 'admin' && password === 'admin123') {
        resolve({ role: 'admin', token: 'fake-admin-token' });
      } else if (username === 'user' && password === 'user123') {
        resolve({ role: 'user', token: 'fake-user-token' });
      } else {
        reject(new Error('Invalid credentials'));
      }
    }, 500);
  });
}

export function fetchProducts(token) {
  // token is ignored in this demo
  return fetch('https://fakestoreapi.com/products').then((res) => res.json());
}

export function fetchReports(token) {
  // pretend reports come from another endpoint
  return fetch('https://jsonplaceholder.typicode.com/posts?_limit=10').then((res) =>
    res.json(),
  );
}

// simple weather call using open-meteo (no key required).
// caller may specify lat/lon; defaults are Tokyo.
export function fetchWeather(lat = 35, lon = 139) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
  return fetch(url).then((res) => res.json());
}

// geocoding helper using open-meteo geocoding API
export function fetchCoordinates(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
  return fetch(url)
    .then((res) => res.json())
    .then((data) => {
      if (data && data.results && data.results.length > 0) {
        return data.results[0]; // contains latitude and longitude
      }
      throw new Error('City not found');
    });
}
