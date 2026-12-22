import { site } from "@/lib/site";

/**
 * What a customer pays other companies to keep a website online, in US dollars a year, [low, high].
 * Every page that mentions these costs reads them from here. Checked December 2026 against published
 * prices: .com renewals at the main registrars, and entry shared-hosting plans, whose first-year
 * offers are much cheaper than their renewals. Check them again once a year.
 */
type Range = readonly [number, number];
export const runningCosts: { domain: Range; hostingFirstYear: Range; hostingRenewal: Range } = {
  domain: [10, 25],
  hostingFirstYear: [12, 60],
  hostingRenewal: [55, 215],
};

const { domain, hostingFirstYear, hostingRenewal } = runningCosts;
const to = ([lo, hi]: Range) => `$${lo} to $${hi}`;

/** One year of domain and hosting once the first-year hosting offer has ended. */
export const yearlyAfterFirst: Range = [domain[0] + hostingRenewal[0], domain[1] + hostingRenewal[1]];

/** Build price plus domain and hosting for a number of years (1 or more). */
export const costOver = (years: number, build: number = site.startingPrice): Range => {
  const total = (i: 0 | 1) => build + domain[i] * years + hostingFirstYear[i] + hostingRenewal[i] * (years - 1);
  return [total(0), total(1)];
};

/** Reads after "Domain and hosting are separate:" or similar. */
export const runningCostsText = `a .com domain is usually about ${to(domain)} a year, and basic hosting about ${to(hostingFirstYear)} for the first year, then ${to(hostingRenewal)} a year when it renews`;
