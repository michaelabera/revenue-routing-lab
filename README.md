# Revenue Routing Lab

A lightweight GTM and RevOps proof-of-work lab for founders, revenue teams, and hiring managers: turn fictional inbound, partner, and commercial-finance intake into deterministic, review-ready handoffs without PII or live CRM writes.

**[Live demo](https://revenue-routing-lab.vercel.app/)** · **[CI](https://github.com/michaelabera/revenue-routing-lab/actions/workflows/ci.yml)** · **[Portfolio](https://michael-abera-portfolio.vercel.app?utm_source=github&utm_medium=revenue_routing_lab)**

![Fictional enterprise intake routed to a simulated, human-reviewed handoff](docs/assets/routing-preview.png)

## What to evaluate

- **Founders / revenue teams:** See how consistent intake rules, missing-document holds, and clear handoffs can support GTM workflow design.
- **Recruiters / hiring managers:** Inspect the routing contract, traceable simulated export, and automated tests as evidence of RevOps and implementation skills.
- **Try the demo:** Choose a fictional scenario, run the workflow, and inspect the proposed route, checklist, and handoff. Export the redacted JSON preview for human review; no messages or CRM/webhook writes occur.

The Founders CTA in the demo is a separate commercial intake (default: Tally form `5X4rRv`), not a demo feedback questionnaire or part of the zero-PII simulation.

## Architecture

```mermaid
flowchart LR
  A[Fictional Intake Scenario] --> B[Deterministic Router]
  B --> C[Route Decision + Missing-Info Checklist]
  B --> D[Simulated HubSpot Record]
  B --> E[Template Follow-Up + Async Handoff Brief]
```

### Routing Contract Snapshot

| Input State | Guardrail / Rule | Output Artifact |
| --- | --- | --- |
| Enterprise inbound or SMB GTM automation | Known scenario; human review required | `sales_assisted` handoff with trace ID |
| Commercial finance restructuring with missing documents | Hold for missing information; no underwriting decision | `funding_review` preview with `needs_documents` checklist |
| Duplicate flag or missing scenario | Duplicate takes precedence; hold for manual review | `manual_review` preview with status and missing fields |

<details>
<summary>Fictional intake → redacted export contract</summary>

The raw example contains only fictional categorical data. Unknown fields are discarded; no CRM or webhook write occurs.

```json
{
  "scenarioId": "commercial-finance-restructuring",
  "submittedDocuments": ["business_registration"],
  "duplicateContact": false,
  "unusedField": "fictional-only"
}
```

The simulated JSON export contains the decision, not the raw intake:

```json
{
  "version": 1,
  "traceId": "123e4567-e89b-42d3-a456-426614174000",
  "simulation": true,
  "destination": "hubspot_or_webhook_preview",
  "scenarioId": "commercial-finance-restructuring",
  "route": "funding_review",
  "status": "needs_documents",
  "missingFields": [],
  "missingDocuments": ["financial_statements"],
  "humanReviewRequired": true
}
```

</details>

### Trade-offs & Boundaries

Deterministic allowlists keep exports small and auditable, but the demo does not detect duplicates, verify documents, or perform live integrations. `ready` means ready for human review, not automatic action. See the [routing spec](docs/routing-spec.md) for precedence and failure modes.

## Boundaries & Guardrails
- **Simulated / fictional data only:** No live CRM writes, no browser API keys, and no PII.
- **Not an underwriting decision:** Funding and restructuring intakes require human review.
- **Stack constraints:** Built for lean local runs on macOS without heavy databases or excluded enterprise tools.
- **Verification:** Typecheck, tests, and production build checks run prior to merge.
