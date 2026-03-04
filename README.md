# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is currently not compatible with SWC. See [this issue](https://github.com/vitejs/vite-plugin-react/issues/428) for tracking the progress.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

---

## Application Overview

This project now includes a simple role-based login flow using React Router and Bootstrap for styling.

### Pages & Roles

- `/login` – user can enter credentials.
  - **admin** / **admin123** → redirected to **product list** page
  - **user** / **user123** → redirected to **reports** page
- `/admin` – products table fetched from a public API (admin role only).
- `/user` – enter a city name to fetch current weather (temperature, wind, time) using open‑meteo geocoding + forecast APIs (user role only).

A logout button appears in the navbar when logged in and returns the user to the login page.

### Setup and running

```bash
cd project15
npm install           # installs react-router-dom & bootstrap
npm run dev           # start Vite development server
```

Bootstrap is pulled in via npm import and CDN fallback in `index.html`.

