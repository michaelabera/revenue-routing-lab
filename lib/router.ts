import scenarios from "../data/scenarios.json" with { type: "json" };

export type Route =
  | "sales_assisted"
  | "self_serve"
  | "partner"
  | "funding_review"
  | "manual_review";

export type ScenarioId = keyof typeof scenarios;
type ConfiguredRoute = Exclude<Route, "manual_review">;

const configuredRoutes: readonly string[] = [
  "sales_assisted",
  "self_serve",
  "partner",
  "funding_review",
];

function isConfiguredRoute(route: string): route is ConfiguredRoute {
  return configuredRoutes.includes(route);
}

export interface RoutingResult {
  scenarioId: ScenarioId;
  route: Route;
  status: "ready" | "needs_documents" | "duplicate_contact";
  missingDocuments: string[];
}

interface RouteOptions {
  submittedDocuments?: string[];
  duplicateContact?: boolean;
}

export function routeScenario(
  scenarioId: string,
  options: RouteOptions = {},
): RoutingResult {
  if (!Object.hasOwn(scenarios, scenarioId)) {
    throw new RangeError(`Unknown scenario: ${scenarioId}`);
  }

  const scenario = scenarios[scenarioId as ScenarioId];
  if (!isConfiguredRoute(scenario.route)) {
    throw new TypeError(`Invalid route for scenario: ${scenarioId}`);
  }

  const submittedDocuments = new Set(options.submittedDocuments ?? []);
  const missingDocuments = scenario.requiredDocuments.filter(
    (document) => !submittedDocuments.has(document),
  );

  if (options.duplicateContact) {
    return {
      scenarioId: scenarioId as ScenarioId,
      route: "manual_review",
      status: "duplicate_contact",
      missingDocuments,
    };
  }

  return {
    scenarioId: scenarioId as ScenarioId,
    route: scenario.route,
    status: missingDocuments.length > 0 ? "needs_documents" : "ready",
    missingDocuments,
  };
}
