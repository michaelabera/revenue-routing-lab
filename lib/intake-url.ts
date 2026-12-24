export const PORTFOLIO_URL =
  "https://michael-abera-portfolio.vercel.app?utm_source=github&utm_medium=revenue_routing_lab";

export const DEFAULT_TALLY_INTAKE_URL = "https://tally.so/r/5X4rRv";

export function getIntakeUrl(configuredUrl: string | undefined): string {
  if (!configuredUrl) return DEFAULT_TALLY_INTAKE_URL;
  try {
    const url = new URL(configuredUrl);
    const isTallyForm =
      url.protocol === "https:" &&
      url.hostname === "tally.so" &&
      /^\/r\/[a-zA-Z0-9]+\/?$/.test(url.pathname) &&
      !url.search &&
      !url.hash &&
      !url.username &&
      !url.password;
    return isTallyForm ? url.href : DEFAULT_TALLY_INTAKE_URL;
  } catch {
    return DEFAULT_TALLY_INTAKE_URL;
  }
}
