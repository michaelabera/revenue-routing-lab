"use client";

import type { Route } from "../lib/router";
import type { RoutingDecision } from "../lib/routing-contract";
import { HandoffArtifact } from "./HandoffArtifact";

const routeLabels: Record<Route, string> = {
  sales_assisted: "Sales-assisted",
  self_serve: "Self-serve",
  partner: "Partner team",
  funding_review: "Funding intake triage",
  manual_review: "Manual review",
};

export function WorkflowResult({ result, traceId }: { result: RoutingDecision; traceId: string }) {
  return (
    <section className="results" aria-labelledby="results-heading">
      <div className="result-heading">
        <div>
          <p className="eyebrow">02 / Workflow output</p>
          <h2 id="results-heading">Here&apos;s the handoff</h2>
        </div>
        <span className="safety-badge">
          Simulated / Fictional Data Only — Not an Underwriting Decision
        </span>
      </div>
      <div className="result-grid">
        <article className="panel decision-card">
          <p className="card-kicker">Route decision</p>
          <h3>{routeLabels[result.route]}</h3>
          <p>Status: {result.status.replaceAll("_", " ")}. Human review is required before any action.</p>
          <div className="checklist">
            <h4>Missing-info checklist</h4>
            <ul>
              {[...result.missingFields, ...result.missingDocuments].length ? (
                [...result.missingFields, ...result.missingDocuments].map((item) => (
                  <li key={item}><span aria-hidden="true">□</span>{item.replaceAll("_", " ")}</li>
                ))
              ) : <li><span aria-hidden="true">✓</span>None identified in this example.</li>}
            </ul>
          </div>
        </article>
        <article className="panel record-card">
          <p className="card-kicker">Simulated HubSpot / webhook routing</p>
          <p>Scenario: {result.scenarioId ?? "missing"}</p>
          <p>Trace ID: {traceId}</p>
          <p>Preview only. No contact data or network requests.</p>
        </article>
      </div>
      <HandoffArtifact decision={result} traceId={traceId} />
    </section>
  );
}
