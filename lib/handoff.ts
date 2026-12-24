import type { RoutingDecision } from "./routing-contract.ts";

export function createHandoff(decision: RoutingDecision, traceId: string) {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(traceId)) {
    throw new TypeError("Trace ID must be a UUIDv4");
  }
  const payload = {
    version: 1,
    traceId,
    simulation: true,
    destination: "hubspot_or_webhook_preview",
    scenarioId: decision.scenarioId,
    route: decision.route,
    status: decision.status,
    missingFields: decision.missingFields,
    missingDocuments: decision.missingDocuments,
    humanReviewRequired: true,
  } as const;
  const json = JSON.stringify(payload, null, 2);
  const markdown = [
    "# Simulated routing handoff",
    "",
    `- Trace ID: ${payload.traceId}`,
    `- Scenario: ${payload.scenarioId ?? "missing"}`,
    `- Route: ${payload.route}`,
    `- Status: ${payload.status}`,
    `- Missing fields: ${payload.missingFields.join(", ") || "none"}`,
    `- Missing documents: ${payload.missingDocuments.join(", ") || "none"}`,
    "",
    "Human review required. No CRM or webhook request was sent. Not an underwriting decision.",
    "",
    "## Simulated HubSpot / webhook JSON",
    "",
    "```json",
    json,
    "```",
    "",
  ].join("\n");
  return { json, markdown };
}
