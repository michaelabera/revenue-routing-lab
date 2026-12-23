"use client";

import { useState } from "react";
import { ScenarioPicker } from "../components/ScenarioPicker";
import { WorkflowResult } from "../components/WorkflowResult";
import { routeScenario } from "../lib/router";
import type { RoutingResult, ScenarioId } from "../lib/router";

const sampleDocuments: Record<ScenarioId, string[]> = {
  "enterprise-inbound": [],
  "self-serve": [],
  "partner-referral": [],
  "funding-intake": ["business_registration"],
};

const TALLY_INTAKE_URL = "#";

export default function Home() {
  const [selectedScenario, setSelectedScenario] =
    useState<ScenarioId>("enterprise-inbound");
  const [result, setResult] = useState<RoutingResult | null>(null);

  function runWorkflow() {
    setResult(
      routeScenario(selectedScenario, {
        submittedDocuments: sampleDocuments[selectedScenario],
      }),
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
        <WorkflowResult result={result} scenarioId={selectedScenario} />
      ) : (
        <p className="muted" role="status" style={{ margin: "18px 4px 0" }}>
          Choose a scenario and run the workflow to see its simulated handoff.
        </p>
      )}

      <nav className="cta-bar" aria-label="Next steps">
        <a
          className="cta-link"
          href="https://michael-abera-portfolio.vercel.app?utm_source=github&utm_medium=revenue_routing_lab"
          rel="noreferrer"
          target="_blank"
        >
          <strong>Recruiters / Hiring Managers</strong>
          <span>View Michael’s portfolio →</span>
        </a>
        <a className="cta-link" href={TALLY_INTAKE_URL}>
          <strong>Founders / Business Owners</strong>
          <span>Request a GTM / Intake Build →</span>
        </a>
      </nav>
    </main>
  );
}
