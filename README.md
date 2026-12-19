# Collab
 A forum with node.js/React for musicians to find collabs!

Live at https://c0llab.netlify.app

## Local setup

Use Node.js 22.12+ on the 22.x line or Node.js 24 LTS. Install from the lockfiles before starting the app. Installed modules are no longer checked in.

```sh
npm ci
npm ci --prefix Backend
npm ci --prefix frontend
npm run dev
```

The Vite frontend runs on http://localhost:3000 and the API on port 4000.
Set REACT_APP_API_URL to override the public API URL at build time.
Run `npm test --prefix frontend` and `npm run build --prefix frontend` to check the frontend.
Deploy the generated `frontend/build` directory with its Netlify redirects.
