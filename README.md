# GreenSteps

GreenSteps is a polished, responsive climate-action community aligned with **UN Sustainable Development Goal 13: Climate Action**. Residents can discover practical challenges, estimate their carbon impact, and submit personal pledges.

## Features

- Challenge discovery with category filters and search
- Live impact dashboard for pledges and community participation
- Pledge flow with a completion-level slider and calculated CO2 estimate
- Responsive navigation and mobile-first layout
- Advanced feature: personal impact calculator with per-challenge, adjustable completion estimates
- Accessible dialogs, semantic sections, and clear feedback states

## Tech stack

- **Frontend:** React 19, TypeScript, Vite, Lucide icons
- **Backend:** Node.js, Express 5, TypeScript, Zod
- **Testing:** Vitest, Supertest
- **Tooling:** npm workspaces, TypeScript compiler

## Repository structure

```text
api/
  src/          API application, service logic, types, and unit tests
  test/         End-to-end HTTP tests
client/
  src/          React application and styles
DEPLOYMENT.md   Deployment record and issue log
CONTRIBUTIONS.md Individual contribution log
screenshots/    UI captures
```

## Local setup

### Requirements

- Node.js 20 or newer
- npm 10 or newer

### Install and run

```powershell
npm install
npm run dev
```

- Frontend: `http://localhost:5173`
- API: `http://localhost:4000`
- Health check: `http://localhost:4000/api/health`

The Vite development server proxies `/api` requests to the local Express server.

### Build

```powershell
npm run build
```

### Tests

```powershell
npm test
```

The API test suite contains unit coverage for impact calculations and service filtering plus end-to-end HTTP coverage for health, challenge, validation, and pledge flows.

## API

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/health` | Service health |
| GET | `/api/challenges` | List/filter challenges |
| GET | `/api/challenges/:id` | Retrieve challenge details |
| POST | `/api/pledges` | Create a pledge |
| GET | `/api/stats` | Retrieve community totals |

## Live deployment

- **Frontend:** https://greensteps-sdg-jkibe-ops.netlify.app
- **Backend/API:** https://greensteps-sdg-jkibe-ops.netlify.app/api
- **Repository:** https://github.com/JKibe-ops/greensteps-sdg-capstone-JKibe-ops

Deployment steps and production configuration are recorded in [DEPLOYMENT.md](DEPLOYMENT.md).

## Screenshots

- [Desktop home](screenshots/desktop-home.png)
- [Mobile home](screenshots/mobile-home.png)
- [Live desktop home](screenshots/live-desktop-home.png)
- [Live mobile home](screenshots/live-mobile-home.png)
