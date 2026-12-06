# AdPilot Studio — Replit import

Actual source of the latest published AdPilot Studio, commit 964b4506661883942090b4e82cb50613b3c87305. This is not a reconstruction from screenshots.

## Import
1. Open https://replit.com/import and choose ZIP import.
2. Upload AdPilot_Studio_Replit.zip.
3. Run `npm start` (no dependencies need installing).
4. Open the preview: homepage, four animated tabs, industry catalogue, goals, multi-account wizard, CSV and optional CRM import, sample report, and report exports are included.
5. Paste REPLIT_AGENT_PROMPT.md into Replit Agent to finish authentication without redesigning the app.

## Authentication needs migration
The original app used ChatGPT Sites authentication and Cloudflare Worker hosting. This copy uses a dependency-free Node HTTP server for Replit. Credentials, tokens and Git metadata are NOT included.

The report login screen is retained. The server intentionally denies access to actual reports until a real authentication provider is connected. The sample report works. Login buttons open a setup explanation until Replit Agent implements sign-in and sign-up. Do not replace authentication with an always-successful response or a localStorage flag.

## Existing functionality and limits
CSV analysis runs in the browser; pending audit data uses sessionStorage during sign-in. Percentage bars measure data coverage. The extended CSV checklist is included, but automated recommendations currently use core performance metrics. Live Google Ads API, AI integration and sourced industry benchmarks are not connected in the original app and are not added by this export. The homepage experience copy is user-supplied. Fonts use Google Fonts with system fallbacks.

## Editable files
- public/index.html: page shell
- public/app.js: current application and audit flow
- public/style.css: original visual styling
- public/catalogue.js: industry and goal lists
- public/schema.js: API-aligned checklist and CSV template
- server.mjs: portable server and fail-closed authentication endpoint
- .replit: launch and deployment settings

Verify using `npm run check` and `node tests.mjs`.
