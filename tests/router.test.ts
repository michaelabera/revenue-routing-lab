import assert from "node:assert/strict";
import test from "node:test";
import { routeScenario } from "../lib/router.ts";

test("routes each scenario to its configured destination", () => {
  assert.equal(routeScenario("enterprise-inbound").route, "sales_assisted");
  assert.equal(routeScenario("self-serve").route, "self_serve");
  assert.equal(
    routeScenario("partner-referral", {
      submittedDocuments: ["partner_agreement"],
    }).route,
    "partner",
  );
  assert.equal(
    routeScenario("funding-intake", {
      submittedDocuments: ["business_registration", "financial_statements"],
    }).route,
    "funding_review",
  );
});

test("reports documents that are still missing", () => {
  const result = routeScenario("funding-intake", {
    submittedDocuments: ["business_registration"],
  });

  assert.equal(result.status, "needs_documents");
  assert.deepEqual(result.missingDocuments, ["financial_statements"]);
});

test("routes duplicate contacts to manual review", () => {
  const result = routeScenario("enterprise-inbound", { duplicateContact: true });

  assert.equal(result.route, "manual_review");
  assert.equal(result.status, "duplicate_contact");
});
