import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { getIntakeUrl, PORTFOLIO_URL } from "../lib/intake-url.ts";

test("Founders CTA uses a working fallback and accepts an HTTPS intake URL", () => {
  for (const value of [undefined, "", "#", "javascript:alert(1)", "http://example.test", "https://user:pass@example.test"]) {
    assert.equal(getIntakeUrl(value), PORTFOLIO_URL);
  }
  assert.equal(getIntakeUrl("https://tally.so/r/example"), "https://tally.so/r/example");
  const page = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.match(page, /href=\{TALLY_INTAKE_URL\}/);
  assert.match(page, /getIntakeUrl\(process\.env\.NEXT_PUBLIC_TALLY_INTAKE_URL\)/);
  assert.doesNotMatch(page, /href=["']#["']/);
});
