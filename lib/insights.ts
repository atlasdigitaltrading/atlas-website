// Insights items that live on other sites (press coverage, webinar recordings).
// Our own articles come from the Keystatic `posts` collection; /insights merges
// both lists newest first. Summary plus link only: never copy third-party text.
export type ExternalInsight = {
  date: string; // ISO yyyy-mm-dd
  kind: string; // badge, e.g. "Traders Magazine", "Webinar"
  title: string;
  summary: string;
  href: string;
  cta: string;
};

export const EXTERNAL_INSIGHTS: ExternalInsight[] = [
  {
    date: "2026-12-22",
    kind: "Traders Magazine",
    title: "Outlook 2027: Kiran Pingali, Atlas Digital Markets",
    summary:
      "Three changes are converging in 2027 (the end of Rule 611, the end of the closing bell and the tokenized share), and together they move the burden of proving best execution to each firm's own data.",
    href: "https://www.tradersmagazine.com/departments/digital-assets/outlook-2027-kiran-pingali-atlas-digital-markets/",
    cta: "Read on Traders Magazine",
  },
  {
    date: "2026-12-15",
    kind: "Webinar",
    title: "The Great Market Shift: What's Next for Trading in 2027",
    summary:
      "Kiran Pingali joined Mike Baradas and Keith Cacciola of Sterling Trading Tech on 23-hour trading, tokenized securities venues and what happens to best execution if Rule 611 goes.",
    href: "https://sterlingtradingtech.wistia.com/s/hcx2asqph3uku4z",
    cta: "Watch the recording",
  },
];

// Press strip under the homepage hero.
export const FEATURED_IN = EXTERNAL_INSIGHTS[0];

// Standard author bio, shown at the foot of every article.
export const AUTHOR_BIO = {
  name: "Kiran Pingali, CFA",
  role: "Founder and CEO, Atlas Digital Markets",
  bio: "Kiran has spent more than 25 years building electronic trading, smart order routing, execution algorithms and trading analytics at Citigroup, Lehman Brothers, Thomson Reuters/Refinitiv and Bloomberg. He holds an M.Eng in Computer Science from Cornell and an MBA from Columbia.",
  linkedin: "https://www.linkedin.com/in/kiran-pingali/",
};

export function formatLongDate(iso: string): string {
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}
