import { SectionHeading } from "./SectionHeading";
import { SectionLabel } from "./SectionLabel";

const STEPS = [
  { t: "See it live", d: "A 30-minute walkthrough: pre-trade analytics, the router at work and post-trade TCA on real market data.", cta: "Book a demo", href: "#demo" },
  { t: "Get your own number", d: "The Execution Quality Scorecard on one month of your own fills, in 48 hours, with no integration.", cta: "About the Scorecard", href: "/atlas-tca#scorecard" },
  { t: "Run a structured evaluation", d: "AtlasX in parallel with your current stack for 30 days, or a FIX certification sandbox for platforms and custody providers.", cta: "Talk to us", href: "#demo" },
];

export function HowToEngage() {
  return (
    <section id="engage" className="bg-atlas-bg px-[clamp(16px,4vw,56px)] py-[90px]">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-10 text-center">
          <SectionLabel>How to engage</SectionLabel>
          <SectionHeading center>Three ways to start</SectionHeading>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <div key={s.t} className="flex flex-col rounded-[14px] border border-atlas-border bg-atlas-card p-7" style={{ borderLeft: "3px solid #3b82f6" }}>
              <div className="mb-2 text-[12px] font-bold text-atlas-accent">{i + 1}</div>
              <h3 className="font-display m-0 mb-2 text-lg font-bold text-atlas-white">{s.t}</h3>
              <p className="m-0 flex-1 text-[13.5px] leading-relaxed text-atlas-gray">{s.d}</p>
              <a href={s.href} className="mt-5 text-[13px] font-semibold text-atlas-accent no-underline hover:underline">{s.cta} →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
