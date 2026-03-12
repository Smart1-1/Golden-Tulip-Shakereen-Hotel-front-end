# Shakereen Inferno Frontend

Standalone React + Vite app.

## Run

1. Install dependencies:
   - `npm install`
2. Create env file:
   - copy `.env.example` to `.env`
3. Start dev server:
   - `npm run dev`

## Build

- `npm run build`
- Output is generated in `dist/`.

## Backend Link

- Production API is controlled with `VITE_API_BASE_URL`.
- In development, `/api` and `/uploads` can be proxied using `VITE_DEV_API_PROXY_TARGET`.
