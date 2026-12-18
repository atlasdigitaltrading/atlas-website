import { Fragment } from "react";
import { SectionHeading } from "./SectionHeading";
import { SectionLabel } from "./SectionLabel";

type Cell = { v: string; live?: boolean };
const L = (v = "Live"): Cell => ({ v, live: true });
const D = (v: string): Cell => ({ v });

const ROWS: { group: string; rows: [string, Cell, Cell, Cell][] }[] = [
  {
    group: "Traditional markets",
    rows: [
      ["US equities", D("Q1 2027"), D("Q1 2027"), L()],
      ["Options and futures", D("Q2 2027"), D("Q2 2027"), D("Q2 2027")],
    ],
  },
  {
    group: "Newer markets",
    rows: [
      ["Digital assets: spot, options, perps", L(), L(), L()],
      ["Prediction markets", L(), L("Live on Kalshi and Polymarket"), L()],
      ["Tokenized instruments", L(), L(), L()],
    ],
  },
];

export function Coverage() {
  return (
    <section id="coverage" className="px-[clamp(16px,4vw,56px)] py-[90px]" style={{ background: "#09090b" }}>
      <div className="mx-auto max-w-[1100px]">
        <div className="mb-10 text-center">
          <SectionLabel>One engine, every market</SectionLabel>
          <SectionHeading center>One method of measurement in every market a firm trades</SectionHeading>
          <p className="mx-auto mb-0 mt-4 max-w-[720px] text-[15px] leading-relaxed text-atlas-gray">
            Each asset class connects to the same engine through a venue
            adapter and a market data feed. The cost model, the router, the
            algorithms and the measurement are shared, so a firm sees one view
            of execution quality across everything it trades, and one vendor
            answers for all of it.
          </p>
        </div>
        <div className="overflow-x-auto rounded-[14px] border border-atlas-border bg-atlas-card">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-atlas-border text-[10.5px] font-bold uppercase tracking-[0.12em] text-atlas-gray-dark">
                <th className="px-5 py-3">Asset class</th>
                <th className="px-5 py-3">Predict: pre-trade cost</th>
                <th className="px-5 py-3">Route: SOR, algorithms, RFQ</th>
                <th className="px-5 py-3">Measure: TCA and best execution</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((g) => (
                <Fragment key={g.group}>
                  <tr className="border-b border-atlas-border/60">
                    <td colSpan={4} className="px-5 pb-1.5 pt-4 text-[11px] font-bold uppercase tracking-[0.12em] text-atlas-accent">{g.group}</td>
                  </tr>
                  {g.rows.map(([name, ...cells]) => (
                    <tr key={name} className="border-b border-atlas-border/60 last:border-b-0">
                      <td className="px-5 py-3 text-[13.5px] font-semibold text-atlas-white">{name}</td>
                      {cells.map((c, i) => (
                        <td key={i} className="px-5 py-3 text-[13px]">
                          <span className={c.live ? "font-semibold text-atlas-green" : "text-atlas-gray"}>{c.v}</span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-0 mt-4 text-center text-[12.5px] text-atlas-gray-dark">
          Availability of each instrument depends on the client&rsquo;s jurisdiction and venue accounts.
        </p>
      </div>
    </section>
  );
}
