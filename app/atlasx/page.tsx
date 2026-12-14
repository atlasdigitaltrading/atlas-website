import type { Metadata } from "next";
import Link from "next/link";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { ProductShot } from "@/components/ProductShot";
import { SectionLabel } from "@/components/SectionLabel";

export const metadata: Metadata = {
  title: "AtlasX: Buy-Side OEMS | Atlas Digital Markets",
  description:
    "The institutional OEMS whose trading models calibrate to each firm's own execution flow. Smart order routing, execution algorithms, RFQ, and pre/post-trade analytics across spot, perpetuals, options, tokenized instruments, and prediction markets.",
  alternates: { canonical: "/atlasx" },
  openGraph: {
    images: [{ url: "/og/og-atlasx-v2.png", width: 1200, height: 630 }],
    title: "AtlasX: Buy-Side OEMS | Atlas Digital Markets",
  },
  twitter: { card: "summary_large_image", images: ["/og/og-atlasx-v2.png"] },
};

// The page is structured as the engine's loop — predict, route, measure,
// recalibrate — because the loop IS the product's differentiator.
const LOOP = ["Predict", "Route", "Measure", "Recalibrate"];

function LoopRail({ active }: { active: number }) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em]">
      {LOOP.map((s, i) => (
        <span key={s} className="flex items-center gap-2">
          <span className={i === active ? "text-atlas-accent" : "text-atlas-gray-darker"}>
            {s}
          </span>
          {i < LOOP.length - 1 ? <span className="text-atlas-gray-darker">·</span> : null}
        </span>
      ))}
    </div>
  );
}

export default function AtlasXPage() {
  return (
    <div className="min-h-screen bg-atlas-bg text-atlas-white">
      <NavBar />
      <div className="h-[68px]" aria-hidden />
      <main className="px-[clamp(16px,4vw,56px)] pb-16 pt-12">
        <div className="mx-auto max-w-[1100px]">
          {/* hero */}
          <div className="mb-16 max-w-[820px]">
            <SectionLabel>AtlasX · Buy-Side OEMS</SectionLabel>
            <h1 className="font-display m-0 text-[clamp(30px,4.5vw,50px)] font-extrabold leading-[1.08] tracking-tight">
              The OEMS that learns
              <br />
              <span className="text-atlas-accent">your</span> execution flow
            </h1>
            <p className="mb-0 mt-5 max-w-[640px] text-[15.5px] leading-relaxed text-atlas-gray">
              For hedge funds, asset managers, and proprietary trading firms.
              AtlasX runs a closed loop on every order: predict the cost, route
              against the prediction, measure what actually happened, and feed
              the difference back into the models, per firm, per venue, per
              instrument. The longer you trade on it, the more accurately it
              executes for you.
            </p>
          </div>

          {/* PREDICT */}
          <section className="mb-16 grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <LoopRail active={0} />
              <h2 className="font-display m-0 text-2xl font-bold">
                Know the cost before you commit size
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-atlas-gray">
                Every order gets a five-component implicit-cost decomposition:
                spread, temporary impact, book-depth walk, timing risk and
                opportunity cost, calibrated to the venues and liquidity that
                order will actually meet. Beside it, the live tape read and
                on-chain context: who is aggressing right now, and whether a
                token unlock lands inside your horizon.
              </p>
              <ul className="mt-4 flex flex-col gap-2 text-[13.5px] text-atlas-offwhite">
                {[
                  "Pre-trade cost model calibrated to your own fills",
                  "Live tape chips: flow, markout state, book imbalance",
                  "Token-unlock warnings on the ticket, before you commit",
                  "Algorithm cost comparison with a recommended schedule",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-[18px] w-[18px] flex-shrink-0 items-center justify-center rounded bg-[rgba(59,130,246,0.12)] text-[10px] font-bold text-atlas-accent">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <ProductShot
              src="/screenshots/v2/onchain.png"
              alt="AtlasX On-Chain analytics: rates and carry, stablecoin liquidity, token unlocks, derivatives context"
              caption="On-Chain context: rates & carry, stablecoin liquidity and unlock calendar, feeding the pre-trade ticket"
              priority
            />
          </section>

          {/* ROUTE */}
          <section className="mb-16">
            <LoopRail active={1} />
            <div className="mb-6 grid grid-cols-1 items-end gap-4 lg:grid-cols-[1fr_auto]">
              <div>
                <h2 className="font-display m-0 text-2xl font-bold">
                  One ticket, every venue, every instrument
                </h2>
                <p className="mb-0 mt-3 max-w-[720px] text-[14px] leading-relaxed text-atlas-gray">
                  Consolidated books across the venues Atlas captures, smart
                  order routing with execution algorithms (TWAP, VWAP, POV,
                  Implementation Shortfall, Arrival, Liquidity Seeker, Iceberg,
                  Pegged and others), plus RFQ for block liquidity, and direct-to-broker
                  routing into the Atlas DESK network. Spot, perpetuals, and options,
                  with prediction markets and tokenized instruments on the same ticket.
                </p>
              </div>
            </div>
            <ProductShot
              src="/screenshots/trading.png"
              alt="AtlasX trading view: multi-venue chart, consolidated order book, smart order router ticket"
              caption="The trading surface: multi-venue chart, consolidated book, SOR ticket with execution strategies"
            />
          </section>

          {/* MEASURE */}
          <section className="mb-16 grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.1fr_1fr]">
            <ProductShot
              src="/screenshots/v2/flow.png"
              alt="AtlasX Flow analytics: morning read, verified taker order flow by venue, absorption"
              caption="Flow & Microstructure: verified taker flow, venue markout league, absorption. Real market tape, never simulation"
            />
            <div>
              <LoopRail active={2} />
              <h2 className="font-display m-0 text-2xl font-bold">
                Measure the market, and yourself
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-atlas-gray">
                The same measurement stack behind our public{" "}
                <Link href="/intelligence" className="text-atlas-accent no-underline hover:underline">
                  Market Intelligence
                </Link>{" "}
                feed, wired into the desk: verified taker flow, per-venue markout,
                book absorption.
                And for your own orders: implementation-shortfall decomposition,
                per-venue attribution, and markouts on every fill.
              </p>
              <ul className="mt-4 flex flex-col gap-2 text-[13.5px] text-atlas-offwhite">
                {[
                  "Market-wide venue markout league: where aggressive flow gets hurt least",
                  "Post-trade TCA: predicted vs realized, component by component",
                  "Full order lifecycle audit trail, drillable to each child fill",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-[18px] w-[18px] flex-shrink-0 items-center justify-center rounded bg-[rgba(59,130,246,0.12)] text-[10px] font-bold text-atlas-accent">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* RECALIBRATE */}
          <section className="mb-16 rounded-[14px] border border-atlas-accent/30 p-8"
            style={{ background: "radial-gradient(70% 130% at 50% 0%, rgba(59,130,246,0.12), transparent 60%), #0f0f12" }}>
            <LoopRail active={3} />
            <h2 className="font-display m-0 text-2xl font-bold">
              The part that compounds
            </h2>
            <p className="mt-3 max-w-[760px] text-[14px] leading-relaxed text-atlas-gray">
              After every execution, the difference between predicted and
              realized cost flows back into the models, automatically, per
              firm, per venue, per instrument pair. No analyst step, no weekly
              refit. Pooled models calibrated on everyone&rsquo;s data and
              applied to no one in particular are a reasonable start and a poor
              finish: the cost that matters is the cost on the venues{" "}
              <em>you</em> trade, at the sizes <em>you</em> trade. That only
              comes from closing the loop, and it is why AtlasX gets more
              accurate for your desk the longer you run on it.
            </p>
          </section>

          {/* intelligence roadmap */}
          <section className="mb-16">
            <div className="mb-6 max-w-[820px]">
              <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.12em] text-atlas-accent">Intelligence roadmap</div>
              <h2 className="font-display m-0 text-2xl font-bold">Classical, explainable machine learning in the execution path</h2>
              <p className="mb-0 mt-3 text-[14px] leading-relaxed text-atlas-gray">
                Every model decision can be attributed, as institutional
                compliance requires. At the core is a displayed-liquidity
                factor: Atlas learns from your own fills how each venue&rsquo;s
                displayed depth relates to what your flow can actually execute.
                The longer a firm runs on Atlas, the sharper its forecasts get,
                and that history stays with the firm.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Phase 1 · Live", "Firm-specific ML calibration", "Residual learning, online coefficient fitting and learned venue ranking, in production."],
                ["Phase 2 · 2027", "Microstructure intelligence", "Toxicity and adverse-selection detection, and market-regime classification."],
                ["Phase 3 · 2027", "Predictive execution", "Forward-looking volatility, volume, liquidity and depth forecasts feeding the router and the algorithms."],
                ["Phase 4 · 2027", "Agentic AI advisory", "Natural-language TCA narratives, a pre-trade strategy advisor and anomaly explanation. The AI recommends and the trader decides."],
              ].map(([k, t, d], i) => (
                <div key={t} className={`rounded-[14px] border bg-atlas-card p-5 ${i === 0 ? "border-atlas-accent/50" : "border-atlas-border"}`}>
                  <div className={`mb-2 text-[11px] font-bold uppercase tracking-[0.12em] ${i === 0 ? "text-atlas-green" : "text-atlas-accent"}`}>{k}</div>
                  <h3 className="font-display m-0 mb-2 text-[15px] font-bold">{t}</h3>
                  <p className="m-0 text-[12.5px] leading-relaxed text-atlas-gray">{d}</p>
                </div>
              ))}
            </div>
          </section>

          {/* tokenized instruments */}
          <section className="mb-16">
            <div className="mb-6 max-w-[820px]">
              <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.12em] text-atlas-accent">Newer markets</div>
              <h2 className="font-display m-0 text-2xl font-bold">One stock, six forms, one reference price</h2>
              <p className="mb-0 mt-3 text-[14px] leading-relaxed text-atlas-gray">
                The same exposure to a US stock now trades as a listed share,
                in the overnight session, as a depository token, on tokenized
                securities venues, as an offshore token and as a perpetual
                future. Each form has its own venue, hours and price. Atlas
                measures every fill, in any form, against one reference price,
                so a firm can show that its client received the best price
                available across all of them.
              </p>
            </div>
            <div className="overflow-x-auto rounded-[14px] border border-atlas-border bg-atlas-card">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-atlas-border text-[10.5px] font-bold uppercase tracking-[0.12em] text-atlas-gray-dark">
                    <th className="px-5 py-3">Instrument</th>
                    <th className="px-5 py-3">Issuers and structure</th>
                    <th className="px-5 py-3">Venues Atlas connects to</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Tokenized stocks and ETFs", "xStocks, Ondo Global Markets, bStocks. Tokens backed by the underlying shares.", "Kraken, Bybit, Bitget, Gate, KuCoin, OKX, Binance"],
                    ["Stock and ETF perpetuals", "Perpetual futures tracking US stocks, ETFs and indices. Price exposure, traded 24/7.", "Binance, Bitget, Hyperliquid, Kraken, OKX, Bybit, MEXC"],
                    ["Tokenized gold", "PAXG and XAUT. Tokens backed by allocated gold.", "Binance, Kraken, OKX, Bybit, Bitget, Gate"],
                    ["US tokenized securities venues", "Tokenized NMS stocks traded under the SEC's 2026 exemption.", "Added as venues open"],
                  ].map(([a, b, c]) => (
                    <tr key={a} className="border-b border-atlas-border/60 align-top last:border-b-0">
                      <td className="px-5 py-3 text-[13px] font-semibold text-atlas-white">{a}</td>
                      <td className="px-5 py-3 text-[13px] leading-relaxed text-atlas-gray">{b}</td>
                      <td className="px-5 py-3 text-[13px] leading-relaxed text-atlas-gray">{c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mb-0 mt-3 text-[12.5px] text-atlas-gray-dark">
              Availability of each instrument depends on the client&rsquo;s jurisdiction and venue accounts.
            </p>
          </section>

          {/* trust */}
          <section className="mb-16 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              ["Deployment", "A dedicated instance per client", "Each client runs on its own instance, with no commingling of data or flow."],
              ["Audit", "Every order replayable", "Any order can be replayed exactly as it happened, with the routing reasoning attached."],
              ["Security", "Keys that trade and cannot withdraw", "Exchange keys carry trading permission only. Assets stay in the client's own venue and custody accounts."],
            ].map(([k, t, d]) => (
              <div key={t} className="rounded-[14px] border border-atlas-border bg-atlas-card p-6">
                <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-atlas-accent">{k}</div>
                <h3 className="font-display m-0 mb-2 text-[16px] font-bold">{t}</h3>
                <p className="m-0 text-[13px] leading-relaxed text-atlas-gray">{d}</p>
              </div>
            ))}
          </section>
          <p className="-mt-10 mb-16 text-[12.5px] text-atlas-gray-dark">
            Architecture: AWS, TimescaleDB, PostgreSQL, Redis and RabbitMQ. Event-sourced, with full audit replay.
          </p>

          {/* CTA */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[14px] border border-atlas-border bg-atlas-card px-7 py-6">
            <div>
              <div className="font-display text-lg font-bold">
                See it on your flow.
              </div>
              <div className="mt-1 text-[13px] text-atlas-gray">
                Integrate in about a week; trade against the simulator until
                satisfied, then turn on production keys.
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/#demo" className="rounded-lg bg-atlas-accent px-5 py-2.5 text-sm font-bold text-white no-underline transition-all hover:bg-atlas-accent-light">
                Book a demo
              </Link>
              <Link href="/atlas-desk" className="rounded-lg border border-atlas-border px-5 py-2.5 text-sm font-semibold text-atlas-offwhite no-underline transition-all hover:border-atlas-accent/40">
                Sell side? Atlas DESK →
              </Link>
              <Link href="/atlas-tca" className="rounded-lg border border-atlas-border px-5 py-2.5 text-sm font-semibold text-atlas-offwhite no-underline transition-all hover:border-atlas-accent/40">
                Keeping your OEMS? Atlas TCA →
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
