import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  DEFAULT_TALLY_INTAKE_URL,
  getIntakeUrl,
  PORTFOLIO_URL,
} from "../lib/intake-url.ts";

test("Founders CTA defaults to the published Tally form and accepts valid Tally URLs", () => {
  for (const value of [undefined, ""]) {
    assert.equal(getIntakeUrl(value), DEFAULT_TALLY_INTAKE_URL);
  }
  assert.equal(DEFAULT_TALLY_INTAKE_URL, "https://tally.so/r/5X4rRv");
  assert.equal(getIntakeUrl("https://tally.so/r/5X4rRv"), DEFAULT_TALLY_INTAKE_URL);
  assert.equal(getIntakeUrl("https://tally.so/r/Ab123/"), "https://tally.so/r/Ab123/");
});

test("invalid or untrusted configured URLs safely fall back to the published form", () => {
  for (const value of [
    "#",
    "javascript:alert(1)",
    "http://tally.so/r/5X4rRv",
    "https://user:pass@tally.so/r/5X4rRv",
    "https://example.test/r/5X4rRv",
    "https://tally.so/",
    "https://tally.so/r/5X4rRv?redirect=https://example.test",
  ]) {
    assert.equal(getIntakeUrl(value), DEFAULT_TALLY_INTAKE_URL);
  }
  assert.notEqual(DEFAULT_TALLY_INTAKE_URL, "#");
  assert.notEqual(DEFAULT_TALLY_INTAKE_URL, PORTFOLIO_URL);
});

test("valid configured form overrides the default; absent or malformed values preserve the original intake", () => {
  const override = "https://tally.so/r/DemoFeedback123";

  assert.equal(getIntakeUrl(override), override);
  assert.equal(getIntakeUrl(undefined), "https://tally.so/r/5X4rRv");
  assert.equal(getIntakeUrl(""), "https://tally.so/r/5X4rRv");
  assert.equal(getIntakeUrl("not a URL"), "https://tally.so/r/5X4rRv");
  assert.equal(getIntakeUrl("https://example.test/r/DemoFeedback123"), "https://tally.so/r/5X4rRv");
});

test("Founders CTA uses the validated public environment variable without a dead anchor", () => {
  const page = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.match(page, /href=\{TALLY_INTAKE_URL\}/);
  assert.match(page, /getIntakeUrl\(process\.env\.NEXT_PUBLIC_TALLY_INTAKE_URL\)/);
  assert.doesNotMatch(page, /href=["']#["']/);
});
