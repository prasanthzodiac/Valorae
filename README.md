# Valorae - https://valorae.vercel.app/

**Valorae** is a React + Vite experience for limited authenticated collectibles and exclusive fan ownership.

**Built by Prasanth Zodiac** — design and application development.

## Prerequisites

- Node **20.18+** (see `.nvmrc`)
- `npm install`

## Environment

Create `.env.local` (see `.env.example`). Variables prefixed with `VITE_` are embedded at build time.

## Run locally

```bash
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deploy

See [DEPLOYMENT.md](./DEPLOYMENT.md) for Vercel and Render.

## Backend SDK

Auth and app APIs use the `@base44/sdk` npm package. Keep `VITE_BASE44_*` environment variables as documented in `.env.example` so the client can reach your hosted backend.
