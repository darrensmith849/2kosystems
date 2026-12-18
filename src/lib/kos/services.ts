import { RATES, TIMEBOX } from "@/lib/pricing";
import { CATALOGUE } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

/**
 * What 2KO Systems does, in one place, for the 2kosystems.com home and the
 * service pages. Prices and timeboxes come from pricing.ts, so this site and
 * 2ko.co.za can never quote different numbers.
 *
 * Note: /websites, /systems and /services on this host redirect to 2ko.co.za
 * (proxy.ts, kept for Google Ads), so the pages here use their own paths.
 */

/** The group's figures, exactly as 2ko.co.za publishes them. */
export const GROUP_FACTS = [
  { b: "1998", s: "2KO established" },
  { b: "1,000+", s: "companies served" },
  { b: "12,000+", s: "professionals trained" },
  { b: "$5bn+", s: "client savings influenced" },
];

export const SERVICES = [
  {
    key: "websites",
    href: "/website-design",
    name: "Websites",
    line: "Fast, professional websites, written for you and live in weeks.",
    from: RATES.siteLaunch,
    time: `Live in ${TIMEBOX.siteLaunch}`,
  },
  {
    key: "systems",
    href: "/business-systems",
    name: "Business systems",
    line: "Job cards, compliance, asset registers and spreadsheets rebuilt as real systems.",
    from: RATES.assetRegister,
    time: `From ${TIMEBOX.assetRegister}`,
  },
  {
    key: "tools",
    href: "/#tools",
    name: "Tools for small businesses",
    line: "A WhatsApp receptionist, online bookings and proper business email.",
    from: null,
    time: "Monthly",
  },
  {
    key: "partners",
    href: "/partners",
    name: "Partner programme",
    line: "Agencies and consultants sell our tools under their own name.",
    from: null,
    time: "No sign-up fee",
  },
] as const;

/** The productised systems, linked to their full pages on 2ko.co.za. */
export const SYSTEMS = CATALOGUE.map((item) => ({ ...item, url: `${SITE_URL}${item.href}` }));
