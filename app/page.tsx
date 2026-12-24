"use client";

import { useState } from "react";
import { ScenarioPicker } from "../components/ScenarioPicker";
import { WorkflowResult } from "../components/WorkflowResult";
import { routeIntake } from "../lib/routing-contract";
import { getIntakeUrl, PORTFOLIO_URL } from "../lib/intake-url";
import type { RoutingDecision } from "../lib/routing-contract";
import type { ScenarioId } from "../lib/router";

const sampleDocuments: Record<ScenarioId, string[]> = {
  "enterprise-inbound": [],
  "smb-gtm-automation": [],
  "self-serve": [],
  "partner-referral": [],
  "funding-intake": ["business_registration"],
  "commercial-finance-restructuring": ["business_registration"],
};

const TALLY_INTAKE_URL = getIntakeUrl(process.env.NEXT_PUBLIC_TALLY_INTAKE_URL);

export default function Home() {
  const [selectedScenario, setSelectedScenario] =
    useState<ScenarioId>("enterprise-inbound");
  const [result, setResult] = useState<{ decision: RoutingDecision; traceId: string } | null>(null);

  function runWorkflow() {
    setResult(
      { decision: routeIntake({
        scenarioId: selectedScenario,
        submittedDocuments: sampleDocuments[selectedScenario],
      }), traceId: crypto.randomUUID() },
    );
  }

  return (
    <main className="page-shell">
      <header className="hero">
        <p className="brand-mark">
          <span className="brand-dot" aria-hidden="true" />
          Revenue Routing Lab
        </p>
        <h1>From intake to the right next step.</h1>
        <p className="hero-copy">
          Explore a small, simulated workflow for routing fictional GTM and
          funding inquiries.
        </p>
      </header>

      <ScenarioPicker
        onRun={runWorkflow}
        onSelect={(scenarioId) => {
          setSelectedScenario(scenarioId);
          setResult(null);
        }}
        selectedScenario={selectedScenario}
      />

      {result ? (
        <WorkflowResult result={result.decision} traceId={result.traceId} />
      ) : (
        <p className="muted" role="status" style={{ margin: "18px 4px 0" }}>
          Choose a scenario and run the workflow to see its simulated handoff.
        </p>
      )}

      <nav className="cta-bar" aria-label="Next steps">
        <a
          className="cta-link"
          href={PORTFOLIO_URL}
          rel="noreferrer"
          target="_blank"
        >
          <strong>Recruiters / Hiring Managers</strong>
          <span>View Michael’s portfolio →</span>
        </a>
        <a className="cta-link" href={TALLY_INTAKE_URL}>
          <strong>Founders / Business Owners</strong>
          <span>{TALLY_INTAKE_URL === PORTFOLIO_URL ? "View portfolio / contact →" : "Request a GTM / Intake Build →"}</span>
        </a>
      </nav>
    </main>
  );
}
