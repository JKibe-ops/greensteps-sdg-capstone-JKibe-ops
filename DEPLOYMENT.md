# Deployment Guide

This document records deployment work for both the client and API. Complete the live provider URLs below during the authorized production deployment step.

## Production targets

- **Client:** static host such as Netlify or Cloudflare Pages
- **API:** Node host such as Render or Railway
- **Frontend URL:** `PENDING - awaiting public deployment`
- **API URL:** `PENDING - awaiting public deployment`

## API deployment

1. Create a Node 20+ web service.
2. Set the root directory to `api`.
3. Set the build command to `npm install && npm run build`.
4. Set the start command to `npm start`.
5. Set `PORT` if required by the provider.
6. Set `CLIENT_ORIGIN` for the deployed frontend origin when the host uses origin restrictions.
7. Deploy and verify `https://API-HOST/api/health` returns `{ "status": "ok" }`.

The API listens on `PORT` and defaults to port `4000`.

## Client deployment

1. Set the root directory to `client`.
2. Set the build command to `npm install && npm run build`.
3. Set the publish directory to `dist`.
4. Set `VITE_API_URL` to the public API origin, for example `https://api.example.com`.
5. Deploy and verify challenge loading and pledge submission.

The application is configured to use the same-origin `/api` route when `VITE_API_URL` is not set, which supports the local proxy and reverse-proxy deployments.

## QA checklist

- Health endpoint responds successfully.
- Challenge list loads under local and production API URLs.
- Category filtering and text search work.
- Pledge validation rejects blank names.
- Pledge submission updates the community totals.
- Desktop, tablet, and mobile layouts render without horizontal overflow.
- Browser refresh works on the static application route.

## Known issues resolved

- Vite is configured with an `/api` proxy for local development.
- API CORS can be controlled from the Express middleware.
- JSON validation is applied before pledge creation.
- TypeScript client and server builds are separated to catch client/server contract errors early.

## Issues to record after deployment

Provider build or runtime errors, environment-variable corrections, DNS or TLS issues, CORS configuration changes, and any post-deployment routing fixes should be added here with the resolution.
