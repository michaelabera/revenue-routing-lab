# Revenue Routing Lab — Repository Instructions
- **Owner:** Michael Abera (`github.com/michaelabera` | `michael-abera-portfolio.vercel.app`).
- **Stack:** Next.js + TypeScript on Vercel. Local machine is an M1 MacBook Pro (8GB RAM)—keep dependencies minimal, no Docker, no heavy local databases.
- **Hard Exclusions:** Never recommend or add Salesforce, GoHighLevel, Twilio, Keeper, Microsoft Azure, or Windows-only tooling.
- **Safety & Data Boundary:** Public demo uses 100% fictional, zero-PII data and deterministic rules. No live CRM keys, no paid AI APIs in the browser, and explicitly NOT an automated credit or underwriting decision (human review required).
- **Testing:** Use Node's built-in `node:test` + `node:assert/strict`. Always verify `npm run typecheck`, `npm run build`, and router tests before pushing to `main`.
