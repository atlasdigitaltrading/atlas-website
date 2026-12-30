import Link from "next/link";
import { SectionHeading } from "./SectionHeading";
import { SectionLabel } from "./SectionLabel";

// The four 2026 changes behind the company's timing. Permanent, so the
// argument does not disappear with any one event.
const ITEMS: { date: string; t: string; d: string; link?: { href: string; label: string } }[] = [
  {
    date: "June 11, 2026",
    t: "Trade-through rule",
    d: "The SEC proposed rescinding Rules 611 and 610(e) of Regulation NMS, and voted to rescind them on December 18, effective mid-2027. Best execution becomes the main protection for client orders.",
    link: { href: "/best-execution", label: "What it means for best execution" },
  },
  {
    date: "September 17, 2026",
    t: "Tokenized securities venues",
    d: "An SEC exemption lets tokenized NMS stocks trade on new venues outside the exchange framework until 2031.",
  },
  {
    date: "October 28, 2026",
    t: "DTCC tokenization",
    d: "DTCC's Tokenization Service went live with 34 eligible securities, so the same security can be held in two forms.",
  },
  {
    date: "December 6, 2026",
    t: "Overnight sessions",
    d: "US exchanges and the SIPs move to 23 hours a day, five days a week. More hours means more sessions to measure.",
  },
];

export function WhyNow() {
  return (
    <section id="why-now" className="bg-atlas-bg px-[clamp(16px,4vw,56px)] py-[90px]">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-12 text-center">
          <SectionLabel>Why now</SectionLabel>
          <SectionHeading center>
            Four changes in 2026 take away the price a firm used to be handed
          </SectionHeading>
          <p className="mx-auto mb-0 mt-4 max-w-[680px] text-[15px] leading-relaxed text-atlas-gray">
            Each one creates fills a firm has to explain. The same stock now
            trades in more places and at more hours, and the duty of best
            execution stays. Each firm will have to measure its own execution,
            on its own orders.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((i) => (
            <div key={i.t} className="rounded-[14px] border border-atlas-border bg-atlas-card p-6" style={{ borderTop: "3px solid #3b82f6" }}>
              <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-atlas-accent">{i.date}</div>
              <h3 className="font-display m-0 mb-2 text-[17px] font-bold text-atlas-white">{i.t}</h3>
              <p className="m-0 text-[13px] leading-relaxed text-atlas-gray">{i.d}</p>
              {i.link ? (
                <Link href={i.link.href} className="mt-3 inline-block text-[13px] font-semibold text-atlas-accent no-underline hover:underline">
                  {i.link.label} →
                </Link>
              ) : null}
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-4 rounded-[14px] border border-atlas-accent/30 bg-atlas-accent/[0.06] p-6 md:flex-row md:items-center md:justify-between">
          <p className="m-0 max-w-[820px] text-[15px] leading-relaxed text-atlas-offwhite">
            <span className="font-bold text-atlas-white">The arithmetic.</span>{" "}
            One basis point on $1 billion traded is $100,000 a year. For a
            broker-dealer, a tenth of a cent per share on 1 billion shares is
            $1 million a year. The Execution Quality Scorecard gives each firm
            its own number.
          </p>
          <a href="/atlas-tca#scorecard" className="flex-shrink-0 rounded-lg bg-atlas-accent px-5 py-2.5 text-sm font-bold text-white no-underline transition-all hover:bg-atlas-accent-light">
            Get your number →
          </a>
        </div>
      </div>
    </section>
  );
}
