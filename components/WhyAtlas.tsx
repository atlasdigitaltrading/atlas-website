import { SectionHeading } from "./SectionHeading";
import { SectionLabel } from "./SectionLabel";

const leaders = [
  {
    name: "Kiran Pingali",
    title: "Founder & CEO",
    credentials: [
      "Ex-Citigroup · Ex-Lehman Brothers · Ex-Thomson Reuters/Refinitiv · Ex-Bloomberg",
      "25+ years in electronic trading & market structure",
      "Masters in Engineering (Computer Science), Cornell University",
      "Masters in Business Administration, Columbia University",
      "Chartered Financial Analyst (CFA), CFA Institute",
    ],
    linkedin: "https://www.linkedin.com/in/kiran-pingali/",
  },
];

// Advisors, not employees. The founder card above is the only operating
// role shown. Roles and credentials as supplied 2026-11-08; LinkedIn URLs
// as supplied (profiles are login-walled, so titles could not be checked
// against LinkedIn itself).
const advisors = [
  {
    name: "Raji Khabbaz",
    role: "Advisor, Capital Formation",
    credentials:
      "UC Berkeley, Harvard MBA. 25+ years in M&A, VC and private equity at Morgan Stanley, Gleacher & Co. and Harris & Harris Group; co-founded three alternative asset managers.",
    linkedin: "https://www.linkedin.com/in/raji-khabbaz-44a03472/",
  },
  {
    name: "Keith Yanowitz",
    role: "Advisor, Strategy and Business Development",
    credentials:
      "Wharton, Columbia MBA. Institutional finance and crypto-markets background; commercial strategy and business development.",
    linkedin: "https://www.linkedin.com/in/keithyanowitz/",
  },
  {
    name: "Patrick Toolis",
    role: "Advisor, Machine Learning and Agentic AI",
    credentials:
      "Stanford BS and MS (Computer Science). 20+ years as senior engineer and quantitative strategist at Instinet, Cboe, Microsoft and American Express.",
    linkedin: "https://www.linkedin.com/in/patrick-toolis-4598a81/",
  },
];

const diffs = [
  {
    t: "Pre-Trade ↔ Post-Trade Feedback Loop",
    d: "Our pre-trade cost models are continuously calibrated from post-trade TCA outcomes. The more you trade, the more accurate your cost predictions become: a compounding moat.",
  },
  {
    t: "Venue-Agnostic Smart Routing",
    d: "Not tied to any single exchange or liquidity pool. Atlas routes across all major CEXs and DEXs, scoring venues in real-time on fill probability, latency, fees, and market impact.",
  },
  {
    t: "Modular Architecture",
    d: "Use the full stack or integrate individual modules. Need just SOR? Just the measurement layer (Atlas TCA)? The engine behind your own platform (Atlas Infrastructure)? Atlas's microservices architecture lets you deploy what you need.",
  },
  {
    t: "Transparent, Unconflicted",
    d: "Atlas is a pure technology provider: no proprietary book, no venue rebates, no conflicts of interest. AtlasX and Atlas TCA are agency-only; Atlas DESK serves both agency and principal desks.",
  },
];

export function WhyAtlas() {
  return (
    <section
      id="why-atlas"
      className="px-[clamp(16px,4vw,56px)] py-[100px]"
      style={{
        background: "linear-gradient(180deg, #09090b 0%, #0f0f12 100%)",
      }}
    >
      <div className="mx-auto max-w-[1200px]">
        <SectionLabel>Why Atlas</SectionLabel>
        <SectionHeading>
          Built by practitioners
        </SectionHeading>
        <p className="mb-12 mt-5 max-w-[820px] text-[15px] leading-relaxed text-atlas-gray">
          Atlas is built by a team that spent decades on the institutional side
          of electronic trading, building the platforms that route orders,
          measure execution quality, and help traders prove best execution.
          That experience is the foundation of every feature in the platform.
        </p>

        <div className="mx-auto mb-10 grid max-w-[720px] grid-cols-1 gap-5">
          {leaders.map((l) => (
            <div
              key={l.name}
              className="flex flex-col rounded-xl border border-atlas-border bg-atlas-card p-[22px]"
            >
              <div className="text-[15px] font-bold text-atlas-white">
                {l.name}
              </div>
              <div className="mt-1 text-[13px] font-semibold text-atlas-accent">
                {l.title}
              </div>
              <ul className="mt-3 flex flex-col gap-1 text-[13px] text-atlas-gray">
                {l.credentials.map((c) => (
                  <li key={c}>- {c}</li>
                ))}
              </ul>
              <a
                href={l.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-atlas-accent no-underline hover:underline"
              >
                LinkedIn Profile →
              </a>
            </div>
          ))}
        </div>

        <h3 className="font-display mb-4 text-center text-sm font-bold uppercase tracking-[0.14em] text-atlas-gray">
          Advisors
        </h3>
        <div className="mb-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {advisors.map((a) => (
            <div
              key={a.name}
              className="flex flex-col rounded-xl border border-atlas-border bg-atlas-card p-[18px]"
            >
              <div className="text-[14px] font-bold text-atlas-white">{a.name}</div>
              <div className="mt-1 text-[12px] font-semibold text-atlas-accent">{a.role}</div>
              <p className="m-0 mt-2.5 flex-1 text-[12.5px] leading-relaxed text-atlas-gray">
                {a.credentials}
              </p>
              <a
                href={a.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-atlas-accent no-underline hover:underline"
              >
                LinkedIn Profile →
              </a>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {diffs.map((d) => (
            <div
              key={d.t}
              className="rounded-xl border border-atlas-border bg-atlas-card p-[22px] transition-colors duration-300 hover:border-[rgba(59,130,246,0.35)]"
            >
              <h4 className="font-display mb-2 text-base font-bold text-atlas-white">
                {d.t}
              </h4>
              <p className="m-0 text-[13px] leading-relaxed text-atlas-gray">
                {d.d}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
