# Routing simulation specification

This is a fictional, zero-PII, deterministic triage demonstration. Do not enter real intake data or documents. The browser sends no HubSpot or webhook requests; exports are local previews, not integration payloads or approvals. The trace ID is a random UUID generated per run, not derived from intake data or a persistent deduplication key.

## Contract and precedence

`routeIntake` accepts an untrusted value. `redactIntake` retains only a known scenario ID, known document-presence labels and the explicit duplicate flag; it discards all other fields and values, including names, contact details, free text and document contents. Only these categorical fields are needed. Document labels indicate presence, not uploaded documents. The contract does not inspect arbitrary content for PII: unknown data is discarded, not sanitized for reuse.

1. A duplicate flag routes to manual review, even when fields or documents are missing. Duplicate detection is an input to this simulation, not a lookup; no data is stored or matched.
2. A missing or unrecognized scenario holds for manual review (`missing_fields`). The missing field remains visible even when the duplicate flag takes precedence.
3. Missing required document labels produce `needs_documents`, a hold for follow-up, not permission to proceed. The route indicates the intended team.
4. Otherwise, enterprise inbound and SMB GTM automation route to sales-assisted; self-serve routes to self-serve; partner referral routes to partner; funding intake and commercial finance restructuring route to funding review. A complete intake is `ready` for human review, never automatic execution.

The partner route requires `partner_agreement`; both finance scenarios require `business_registration` and `financial_statements`. Unknown document labels are discarded and cannot satisfy requirements. The legacy `routeScenario` API throws on an unknown scenario; the public simulation contract instead holds it without echoing the input. No document text, identifiers, financial figures, company names, or personal data belong in the demo or exports.

## Failure modes and human boundaries

Missing fields, unknown categories, missing documents and duplicate flags require a human to resolve the hold before proceeding. No external state exists to detect real duplicates or verify documents. `ready` only means the simulated checklist is complete. A human must review every proposed route and any follow-up, especially commercial finance or restructuring; this is not credit, legal, funding or underwriting advice or a decision. No messages, CRM updates, webhook requests or credit decisions are performed.

Exports contain only the redacted routing decision and trace ID. They are previews, not production schemas; review before sharing. A bad trace ID is rejected. Clipboard and network permissions are not required for downloads. Set `NEXT_PUBLIC_TALLY_INTAKE_URL` at build time to an HTTPS `tally.so/r/<id>` URL to configure the Founders intake link. Absent or invalid configuration falls back to `https://tally.so/r/5X4rRv`, the published Founders form. This fallback behavior is deliberate and must not be changed from repository code without explicit approval. Any real form must have its own privacy and consent controls and is outside this simulation.

## External forms and feedback

The Founders CTA is for the commercial intake and continues to use the original Tally form by default. Any Q1–Q6 demo feedback questionnaire is a separate, standalone feedback surface: it is not part of this routing simulation and must not replace or be wired into the Founders CTA without explicit approval. The repository does not define or verify the feedback form's questions, branching, privacy notice, consent, or response handling. Any real external form must have its own privacy and consent controls; review those controls and the form branches before publishing or sharing it.

Run `npm ci`, `npm run typecheck`, `npm test`, and `npm run build`. CI uses the same checks on Node 24 without databases or paid services.
