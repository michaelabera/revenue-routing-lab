"use client";

import type { ScenarioId } from "../lib/router";

const scenarioOptions: { id: ScenarioId; label: string }[] = [
  { id: "enterprise-inbound", label: "Enterprise inbound" },
  { id: "smb-gtm-automation", label: "SMB GTM automation" },
  { id: "self-serve", label: "Self-serve signup" },
  { id: "partner-referral", label: "Partner referral" },
  { id: "funding-intake", label: "Funding intake" },
  { id: "commercial-finance-restructuring", label: "Commercial finance restructuring" },
];

interface ScenarioPickerProps {
  selectedScenario: ScenarioId;
  onSelect: (scenarioId: ScenarioId) => void;
  onRun: () => void;
}

export function ScenarioPicker({
  selectedScenario,
  onSelect,
  onRun,
}: ScenarioPickerProps) {
  return (
    <section className="panel picker-panel" aria-labelledby="scenario-heading">
      <div>
        <p className="eyebrow">01 / Choose a workflow</p>
        <h2 id="scenario-heading">Start with a fictional intake</h2>
        <p className="muted">
          See how a simple routing workflow turns an intake into a useful
          handoff.
        </p>
      </div>
      <div className="picker-controls">
        <label className="field-label" htmlFor="scenario">
          Scenario
        </label>
        <select
          className="scenario-select"
          id="scenario"
          value={selectedScenario}
          onChange={(event) => onSelect(event.target.value as ScenarioId)}
        >
          {scenarioOptions.map((scenario) => (
            <option key={scenario.id} value={scenario.id}>
              {scenario.label}
            </option>
          ))}
        </select>
        <button className="button button-primary" onClick={onRun} type="button">
          Run Workflow
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}
