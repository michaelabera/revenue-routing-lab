# Revenue Routing Lab

Interactive Next.js + TypeScript playground demonstrating deterministic GTM and commercial-funding intake triage with zero PII and human-in-the-loop guardrails.

- **Live Demo:** https://revenue-routing-lab.vercel.app/
- **Portfolio:** https://michael-abera-portfolio.vercel.app?utm_source=github&utm_medium=revenue_routing_lab

## Architecture

```mermaid
flowchart LR
  A[Fictional Intake Scenario] --> B[Deterministic Router]
  B --> C[Route Decision + Missing-Info Checklist]
  B --> D[Simulated HubSpot Record]
  B --> E[Template Follow-Up + Async Handoff Brief]
```

## Boundaries & Guardrails
- **Simulated / fictional data only:** No live CRM writes, no browser API keys, and no PII.
- **Not an underwriting decision:** Funding and restructuring intakes require human review.
- **Stack constraints:** Built for lean local runs on macOS without heavy databases or excluded enterprise tools.
- **Verification:** Typecheck, tests, and production build checks run prior to merge.
