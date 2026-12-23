"use client";

import { useState } from "react";
import type { Route, RoutingResult, ScenarioId } from "../lib/router";

const scenarioDetails: Record<
  ScenarioId,
  { label: string; contact: string; email: string; company: string; intake: string }
> = {
  "enterprise-inbound": {
    label: "Enterprise inbound",
    contact: "Avery Morgan",
    email: "avery.morgan@example.com",
    company: "Northstar Analytics",
    intake: "Requested a walkthrough for a multi-team rollout.",
  },
  "self-serve": {
    label: "Self-serve signup",
    contact: "Jordan Lee",
    email: "jordan.lee@example.com",
    company: "Juniper Works",
    intake: "Created a workspace from the self-serve signup flow.",
  },
  "partner-referral": {
    label: "Partner referral",
    contact: "Riley Chen",
    email: "riley.chen@example.com",
    company: "Atlas Field Co.",
    intake: "Referred by a fictional solutions partner.",
  },
  "funding-intake": {
    label: "Funding intake",
    contact: "Casey Patel",
    email: "casey.patel@example.com",
    company: "Bright Harbor Goods",
    intake: "Requested an initial conversation about funding options.",
  },
};

const routeLabels: Record<Route, string> = {
  sales_assisted: "Sales-assisted",
  self_serve: "Self-serve",
  partner: "Partner team",
  funding_review: "Funding intake triage",
  manual_review: "Manual review",
};

interface WorkflowResultProps {
  scenarioId: ScenarioId;
  result: RoutingResult;
}

export function WorkflowResult({
  scenarioId,
  result,
}: WorkflowResultProps) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">(
    "idle",
  );
  const scenario = scenarioDetails[scenarioId];
  const routeLabel = routeLabels[result.route];
  const missingDocuments =
    result.missingDocuments.length > 0
      ? result.missingDocuments
      : ["No missing information in this example."];
  const decisionTrace =
    result.status === "needs_documents"
      ? `${scenario.label} is routed to ${routeLabel}. The workflow flagged the listed information for follow-up; this is a triage handoff, not an approval decision.`
      : `${scenario.label} is routed to ${routeLabel} based on the intake path. No additional information is needed for this simulated handoff.`;
  const followUp =
    result.missingDocuments.length > 0
      ? `Hi ${scenario.contact.split(" ")[0]},\n\nThanks for reaching out. To help us complete the initial intake, could you share the following when convenient: ${result.missingDocuments.join(", ").replaceAll("_", " ")}? This is only an information request and not a funding or underwriting decision.\n\nBest,\nThe Intake Team`
      : `Hi ${scenario.contact.split(" ")[0]},\n\nThanks for reaching out to us. We’ve received your inquiry and routed it to our ${routeLabel.toLowerCase()} team for a follow-up. We’ll be in touch with the next steps.\n\nBest,\nThe Intake Team`;
  const handoffBrief = [
    "ASYNC HANDOFF BRIEF — SIMULATED / FICTIONAL DATA ONLY",
    `Scenario: ${scenario.label}`,
    `Route: ${routeLabel}`,
    `Decision trace: ${decisionTrace}`,
    `Missing information: ${result.missingDocuments.length > 0 ? result.missingDocuments.join(", ").replaceAll("_", " ") : "None identified in this example."}`,
    "",
    "SIMULATED HUBSPOT RECORD",
    `Contact: ${scenario.contact} <${scenario.email}>`,
    `Company: ${scenario.company}`,
    `Intake: ${scenario.intake}`,
    "",
    "TEMPLATE-GENERATED DRAFT FOLLOW-UP",
    followUp,
    "",
    "Fictional data only. Not an underwriting decision.",
  ].join("\n");

  async function copyHandoffBrief() {
    try {
      await navigator.clipboard.writeText(handoffBrief);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  }

  return (
    <section className="results" aria-labelledby="results-heading">
      <div className="result-heading">
        <div>
          <p className="eyebrow">02 / Workflow output</p>
          <h2 id="results-heading">Here’s the handoff</h2>
        </div>
        <span className="safety-badge">
          Simulated / Fictional Data Only — Not an Underwriting Decision
        </span>
      </div>

      <div className="result-grid">
        <article className="panel decision-card">
          <p className="card-kicker">Route decision</p>
          <h3>{routeLabel}</h3>
          <p>{decisionTrace}</p>
          <div className="checklist">
            <h4>Missing-info checklist</h4>
            <ul>
              {missingDocuments.map((document) => (
                <li key={document}>
                  <span aria-hidden="true">
                    {result.missingDocuments.length > 0 ? "□" : "✓"}
                  </span>
                  {document.replaceAll("_", " ")}
                </li>
              ))}
            </ul>
          </div>
        </article>

        <article className="panel record-card">
          <p className="card-kicker">Simulated HubSpot Record</p>
          <dl className="record-list">
            <div>
              <dt>Contact</dt>
              <dd>{scenario.contact}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{scenario.email}</dd>
            </div>
            <div>
              <dt>Company</dt>
              <dd>{scenario.company}</dd>
            </div>
            <div>
              <dt>Intake summary</dt>
              <dd>{scenario.intake}</dd>
            </div>
            <div>
              <dt>Routing status</dt>
              <dd>
                <span className="status-pill">{routeLabel}</span>
              </dd>
            </div>
          </dl>
        </article>
      </div>

      <article className="panel follow-up-card">
        <div className="follow-up-heading">
          <div>
            <p className="card-kicker">Template-Generated Draft Follow-Up</p>
            <p className="muted">
              A draft for review only. Nothing is sent automatically.
            </p>
          </div>
          <button
            className="button button-secondary"
            onClick={copyHandoffBrief}
            type="button"
          >
            {copyState === "copied"
              ? "Copied!"
              : "Copy Async Handoff Brief"}
          </button>
        </div>
        <p className="follow-up-copy">{followUp}</p>
        <p className="copy-feedback" aria-live="polite">
          {copyState === "error"
            ? "Could not copy. Check clipboard permissions and try again."
            : copyState === "copied"
              ? "Brief copied. Paste it into Notion, HubSpot notes, or email."
              : ""}
        </p>
      </article>
    </section>
  );
}
