"use client";

import { useState } from "react";
import { createHandoff } from "../lib/handoff";
import type { RoutingDecision } from "../lib/routing-contract";

export function HandoffArtifact({ decision, traceId }: { decision: RoutingDecision; traceId: string }) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const { markdown, json } = createHandoff(decision, traceId);
  const followUp = decision.missingDocuments.length
    ? `Thank you for your inquiry. Please provide the following information for human review: ${decision.missingDocuments.join(", ").replaceAll("_", " ")}. This is not a funding or underwriting decision.`
    : "Thank you for your inquiry. A team member will review the intake and determine the next step.";

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  }

  function download(content: string, extension: "md" | "json") {
    const blob = new Blob([content], { type: extension === "json" ? "application/json" : "text/markdown" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `routing-handoff-${traceId}.${extension}`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <article className="panel follow-up-card">
      <p className="card-kicker">Exportable handoff</p>
      <p className="muted">Preview only; review before sharing. Nothing is sent automatically.</p>
      <h3>Template-generated draft follow-up</h3>
      <p>{followUp}</p>
      <div className="handoff-actions">
        <button className="button button-secondary" onClick={copyBrief} type="button">Copy handoff</button>
        <button className="button button-secondary" onClick={() => download(markdown, "md")} type="button">Download Markdown</button>
        <button className="button button-secondary" onClick={() => download(json, "json")} type="button">Download JSON</button>
      </div>
      <p className="copy-feedback" aria-live="polite">
        {copyState === "copied" ? "Handoff copied." : copyState === "error" ? "Could not copy. Check clipboard permissions and try again." : ""}
      </p>
      <h3>Markdown preview</h3>
      <pre className="handoff-preview">{markdown}</pre>
      <h3>JSON preview</h3>
      <pre className="handoff-preview">{json}</pre>
    </article>
  );
}
