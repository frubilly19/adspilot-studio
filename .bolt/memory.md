# Project memory

## Product intent & audience

- AdPilot Studio: an ad/audit tool with a homepage featuring four animated tabs, an audit flow, CSV import, and reports generation.
- Imported as an existing Replit project (`AdPilot_Studio_Replit.zip`); user priority is exact preservation of existing design and functionality — no redesign or rebuild.
- Server: Node; Replit-specific config files exist but are to be ignored.

## Brand personality & voice

- Not yet inferable from available context (frontend files missing).

## Visual design & UX direction

- Intended look/behavior lives in frontend files that are currently missing from the import; described only in README (homepage tabs, audit flow, CSV import UI, reports).
- No visual decisions may be made unilaterally — design must come from the original `public` files.

## Decisions, constraints & rationale

- Blocked on missing frontend: server, test script, and Replit config exist, but the `public` folder (`index.html`, `app.js`, `style.css`, `catalogue.js`, `schema.js`) was not included. Do not recreate these screens; wait for the user to supply the original files.
- Auth: replace the former ChatGPT login with real sign-in/sign-up. Supabase database connection is already configured in the project — no user credentials needed.
- Preserve pending audit data through the login flow (in-progress audit state must survive authentication).
- Adapt the Node server configuration for the Bolt environment; ignore Replit-specific configuration files.
- Original server serves the frontend from a `public` folder; README documents the app structure.

## Open questions & assumptions

- Awaiting the original `public` folder (or full `AdPilot_Studio_Replit.zip` contents) from the user.
- Assumption: the existing Supabase connection supports auth tables or auth features needed for sign-in/sign-up — verify once work resumes.
- Test script exists and should be used for verification once the app runs end-to-end.