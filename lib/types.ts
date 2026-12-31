export type ScenarioId =
  | "funding-restructuring"
  | "saas-gtm-automation"
  | "existing-client-support"
  | "incomplete-edge-case";

export type RouteDestination =
  | "human-underwriting-review"
  | "gtm-discovery"
  | "existing-client-support"
  | "manual-triage-fallback";

export interface ScenarioInput {
  id: ScenarioId;
  label: string;
  tag: string;
  summary: string;
  companyName: string;
  contactName: string;
  inquiryText: string;
  inquiryType: "funding" | "gtm" | "support" | "unknown";
  isExistingClient: boolean;
  hasDuplicateEmailWarning: boolean;
  providedDocuments: string[];
  requiredDocuments: string[];
  missingFields: string[];
}

export interface SimulatedHubSpotRecord {
  objectType: "contact_and_deal_simulation";
  lifecycleStage: "opportunity" | "marketingqualifiedlead" | "customer" | "other";
  dealPipeline: "funding_intake" | "gtm_discovery" | "client_support" | "triage_hold";
  routingOwner: string;
  priority: "high" | "medium" | "low";
  duplicateFlag: boolean;
  customProperties: {
    revenue_routing_status: string;
    missing_docs_count: number;
    human_review_required: boolean;
    simulated_record: true;
  };
}

export interface RoutingResult {
  scenarioId: ScenarioId;
  route: RouteDestination;
  routeLabel: string;
  humanReviewRequired: boolean;
  isUnderwritingDecision: false;
  decisionTrace: string[];
  missingItems: string[];
  warnings: string[];
  nextAction: string;
  simulatedHubSpot: SimulatedHubSpotRecord;
  templateFollowUp: string;
  asyncHandoffBrief: string;
}
