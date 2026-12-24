export const PORTFOLIO_URL =
  "https://michael-abera-portfolio.vercel.app?utm_source=github&utm_medium=revenue_routing_lab";

export function getIntakeUrl(configuredUrl: string | undefined): string {
  if (configuredUrl) {
    try {
      const url = new URL(configuredUrl);
      if (url.protocol === "https:" && !url.username && !url.password) return url.href;
    } catch {
      // An invalid configuration uses the working portfolio fallback.
    }
  }
  return PORTFOLIO_URL;
}
