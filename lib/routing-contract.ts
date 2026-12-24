import scenarios from "../data/scenarios.json" with { type: "json" };
import { routeScenario } from "./router.ts";
import type { Route, ScenarioId } from "./router.ts";

const documents = [
  "partner_agreement",
  "business_registration",
  "financial_statements",
] as const;
type Document = (typeof documents)[number];

export interface RedactedIntake {
  scenarioId?: ScenarioId;
  submittedDocuments: Document[];
  duplicateContact: boolean;
}

export interface RoutingDecision {
  scenarioId: ScenarioId | null;
  route: Route;
  status: "ready" | "needs_documents" | "duplicate_contact" | "missing_fields";
  missingFields: "scenarioId"[];
  missingDocuments: string[];
  humanReviewRequired: true;
}

// Only known categorical values cross the boundary; no free text is retained.
export function redactIntake(input: unknown): RedactedIntake {
  const record =
    input !== null && typeof input === "object" && !Array.isArray(input)
      ? input as Record<string, unknown>
      : {};
  const scenarioId =
    typeof record.scenarioId === "string" && Object.hasOwn(scenarios, record.scenarioId)
      ? record.scenarioId as ScenarioId
      : undefined;
  const submitted = record.submittedDocuments;
  const submittedDocuments = Array.isArray(submitted)
    ? documents.filter((document) => submitted.includes(document))
    : [];
  return {
    ...(scenarioId ? { scenarioId } : {}),
    submittedDocuments,
    duplicateContact: record.duplicateContact === true,
  };
}

export function routeIntake(input: unknown): RoutingDecision {
  const intake = redactIntake(input);
  const missingFields: "scenarioId"[] = intake.scenarioId ? [] : ["scenarioId"];
  if (!intake.scenarioId) {
    return {
      scenarioId: null,
      route: "manual_review",
      status: intake.duplicateContact ? "duplicate_contact" : "missing_fields",
      missingFields,
      missingDocuments: [],
      humanReviewRequired: true,
    };
  }
  const result = routeScenario(intake.scenarioId, intake);
  return { ...result, missingFields, humanReviewRequired: true };
}
