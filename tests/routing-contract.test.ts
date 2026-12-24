import assert from "node:assert/strict";
import test from "node:test";
import { redactIntake, routeIntake } from "../lib/routing-contract.ts";
import { createHandoff } from "../lib/handoff.ts";

test("routes enterprise, SMB automation, and restructuring for human review", () => {
  for (const [scenarioId, route] of [
    ["enterprise-inbound", "sales_assisted"],
    ["smb-gtm-automation", "sales_assisted"],
    ["commercial-finance-restructuring", "funding_review"],
  ] as const) {
    const result = routeIntake({
      scenarioId,
      submittedDocuments: ["business_registration", "financial_statements"],
    });
    assert.equal(result.route, route);
    assert.equal(result.status, "ready");
    assert.equal(result.humanReviewRequired, true);
  }
});

test("holds missing and invalid required fields and documents", () => {
  for (const input of [{}, { scenarioId: "unknown" }, null]) {
    const decision = routeIntake(input);
    assert.equal(decision.status, "missing_fields");
    assert.equal(decision.route, "manual_review");
    assert.deepEqual(decision.missingFields, ["scenarioId"]);
  }
  const decision = routeIntake({
    scenarioId: "commercial-finance-restructuring",
    submittedDocuments: ["business_registration", "unknown"],
  });
  assert.equal(decision.status, "needs_documents");
  assert.equal(decision.route, "funding_review");
  assert.deepEqual(decision.missingDocuments, ["financial_statements"]);
});

test("duplicate review takes precedence while preserving missing information", () => {
  const duplicate = routeIntake({
    scenarioId: "commercial-finance-restructuring",
    duplicateContact: true,
  });
  assert.equal(duplicate.route, "manual_review");
  assert.equal(duplicate.status, "duplicate_contact");
  assert.deepEqual(duplicate.missingDocuments, ["business_registration", "financial_statements"]);
  const missing = routeIntake({ duplicateContact: true });
  assert.equal(missing.status, "duplicate_contact");
  assert.deepEqual(missing.missingFields, ["scenarioId"]);
});

test("allowlist removes PII, unknown fields and arbitrary document values from exports", () => {
  const input = {
    scenarioId: "enterprise-inbound",
    name: "Sensitive Example",
    email: "private@example.test",
    nested: { phone: "555-0101" },
    submittedDocuments: ["private@example.test", "partner_agreement"],
  };
  assert.deepEqual(redactIntake(input), {
    scenarioId: "enterprise-inbound",
    submittedDocuments: ["partner_agreement"],
    duplicateContact: false,
  });
  const artifact = createHandoff(routeIntake(input), "123e4567-e89b-42d3-a456-426614174000");
  const payload = JSON.parse(artifact.json);
  assert.equal(payload.traceId, "123e4567-e89b-42d3-a456-426614174000");
  assert.equal(payload.simulation, true);
  assert.equal(payload.humanReviewRequired, true);
  assert.match(artifact.markdown, /Human review required/);
  for (const secret of ["Sensitive Example", "private@example.test", "555-0101", "nested"]) {
    assert.ok(!artifact.markdown.includes(secret));
    assert.ok(!artifact.json.includes(secret));
  }
  assert.throws(() => createHandoff(routeIntake(input), "private@example.test"), TypeError);
});
