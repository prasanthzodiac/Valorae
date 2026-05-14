# Deployment (Vercel & Render)

This app is a **Vite + React SPA**. Production output is the `dist/` folder. All `VITE_*` variables are **inlined at build time**; set them in each host’s environment UI (or linked secrets) before the build runs.

## Prerequisites

- Node **20.18+** (see `.nvmrc` and `package.json` → `engines`).
- Copy `.env.example` to `.env.local` locally; never commit real secrets.

## Vercel

1. Import the Git repository in [Vercel](https://vercel.com/new).
2. Framework preset: **Vite** (auto-detected). Build: `npm run build`, output: `dist`.
3. **Environment variables** (Production / Preview as needed):
   - `VITE_BASE44_APP_ID`
   - `VITE_BASE44_FUNCTIONS_VERSION`
   - `VITE_BASE44_APP_BASE_URL`
4. Deploy. `vercel.json` adds SPA fallbacks to `index.html`, long-cache headers for `/assets/*`, and baseline security headers.

Optional: redeploy after changing any `VITE_*` value so the bundle picks them up.

## Render (static site)

1. **New → Static Site**, connect the repo, or use **Blueprints** with the repo root `render.yaml`.
2. Defaults from `render.yaml`:
   - **Build command:** `npm ci && npm run build`
   - **Publish directory:** `dist`
   - **SPA routing:** rewrite `/*` → `/index.html`
3. In the service **Environment** tab, set the same `VITE_*` keys as above (`sync: false` in the blueprint means you supply values in the dashboard).
4. `NODE_VERSION=20.18.0` is declared for a consistent Node build image.

## Local production check

```bash
npm ci
npm run build
npm run preview
```

Open the printed local URL and verify routes (e.g. refresh on a client route).

## Optional

- **Browser source maps:** set `SOURCEMAP=true` for the build (larger deploy; useful with error tracking).
- **Legacy SDK import shims:** set `BASE44_LEGACY_SDK_IMPORTS=true` only if you still use old `@/integrations`-style paths (Vite plugin feature).

## Troubleshooting

### Windows PowerShell: `npm.ps1 cannot be loaded` / `running scripts is disabled`

PowerShell is blocking the `npm` shim. Use any of these:

1. **Call the CMD shim** (no script policy):  
   `npm.cmd ci` then `npm.cmd run build` then `npm.cmd run preview`
2. **Use Command Prompt** (`cmd.exe`) instead of PowerShell for Node commands.
3. **Relax policy for your user only** (if your org allows it):  
   `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`  
   If a Group Policy overrides this, you must use (1) or (2), or ask IT to allow script execution for your account.
