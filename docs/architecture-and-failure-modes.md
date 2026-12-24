# Architecture and failure modes

Revenue Routing Lab demonstrates deterministic triage with fictional categorical inputs. This note describes repository behavior; it does not assert or verify external Tally form state.

## Architecture

```mermaid
flowchart LR
  A[Browser: fictional scenario] --> B[Allowlist and redact]
  B --> C[Deterministic route]
  C --> D[Local Markdown and JSON export]
  E[Founders CTA] --> F[Commercial Tally intake]
  G[Standalone demo feedback] -. separate; not wired to CTA .-> H[Feedback form, if approved]
```

The browser sends no HubSpot or webhook requests. Exports are local previews, not integration payloads or approvals. The commercial Founders intake is separate from any standalone demo-feedback form.

## Invariants

- Only known scenario IDs, known document-presence labels, and the explicit duplicate flag survive intake redaction; unknown fields and values are discarded.
- Duplicate contact takes precedence and routes to `manual_review`, including when required information is missing.
- Missing or unknown scenario routes to `manual_review` with `missing_fields`.
- `humanReviewRequired` is always true. `ready` means the simulated checklist is complete, not that an action is authorized.
- No live CRM updates, webhook requests, messages, document verification, or credit decisions occur.
- Valid configured Tally URLs must be HTTPS `tally.so/r/<id>` URLs without credentials, query, or fragment. With no valid override, the CTA defaults to the original commercial intake, `https://tally.so/r/5X4rRv`.

## Failure modes

| Condition | Repository behavior |
|---|---|
| Invalid or absent `NEXT_PUBLIC_TALLY_INTAKE_URL` | Falls back to `https://tally.so/r/5X4rRv`; it does not use the portfolio URL. |
| Missing or unknown scenario | Holds for manual review and reports the missing scenario field. |
| Duplicate flag, even with missing information | Routes to manual review; missing information remains in the checklist where applicable. |
| Missing required document labels | Holds with `needs_documents`; route indicates the intended team. |
| Malformed trace ID | Export generation rejects it with a `TypeError`; only UUIDv4 is accepted. |
| Tally privacy notice, consent, branching, or submission handling | Not represented or verified by this repository; requires a separate form review. |

Any Q1–Q6 demo feedback form must remain a separate surface from the commercial Founders intake. Do not replace or wire it into the Founders CTA without explicit approval.
