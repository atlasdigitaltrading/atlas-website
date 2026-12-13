import type { Metadata } from "next";
import Link from "next/link";
import { NavBar } from "@/components/NavBar";
import { TickerStrip } from "@/components/TickerStrip";
import { Footer } from "@/components/Footer";
import { SectionLabel } from "@/components/SectionLabel";
import { DiagramPanel } from "@/components/DiagramPanel";

export const metadata: Metadata = {
  title: "Atlas Infrastructure: White-Label Execution and TCA | Atlas Digital Markets",
  description:
    "Add new markets and best-execution evidence to your trading platform, OMS/EMS, or custody offering without building the stack: digital assets, tokenized instruments and prediction markets through one more FIX destination, or Atlas engines deployed beneath your OMS. White-labeled, non-custodial and non-exclusive.",
  alternates: { canonical: "/atlas-infrastructure" },
  openGraph: {
    images: [{ url: "/og/og-atlas-infrastructure-v2.png", width: 1200, height: 630 }],
    title: "Atlas Infrastructure: White-Label Execution and TCA | Atlas Digital Markets",
  },
  twitter: { card: "summary_large_image", images: ["/og/og-atlas-infrastructure-v2.png"] },
};

const GREEN = "#22c55e";

const PILLARS = [
  {
    t: "Trading platforms and OMS vendors",
    d: "New asset classes behind your front end. Your clients trade digital assets, tokenized instruments and prediction markets in the applications they already use, with pre-trade cost and post-trade TCA on every order.",
  },
  {
    t: "Custody and technology providers",
    d: "Execution and evidence on top of your custody. Atlas adds routing across venues, algorithms and RFQ, and the best-execution evidence a bank's board and examiners ask for. Assets stay in your custody at all times.",
  },
  {
    t: "Your risk layer, activated",
    d: "Execution reports, drop copy and positions flow into your existing OMS and risk systems. Your OMS keeps pre-trade risk, buying power, positions, and books and records.",
  },
  {
    t: "Your brand, your clients, no custody",
    d: "White-label by design: you own the client relationship and the pricing. Atlas is non-custodial and the partnership is non-exclusive.",
  },
];

const COMPARE: [string, string, string][] = [
  ["Where the engine runs", "Atlas-hosted, outside the partner perimeter", "Deployed inside the partner's environment, no outbound egress required"],
  ["Order path", "Partner OMS sends orders for newer markets to Atlas over FIX 4.4 or REST; Atlas executes and reports back", "Partner OMS calls the Atlas engine for routing and algorithm decisions; the OMS keeps the order and its own exchange managers"],
  ["Venue connectivity", "Atlas's own connectivity to the major digital-asset, tokenized-instrument and prediction-market venues", "The partner's exchange managers; Atlas supplies newer-market connectivity where the partner has none"],
  ["Measurement", "Pre-trade cost and post-trade TCA on orders routed through Atlas", "A separate TCA engine measuring the OMS's full order history, every asset class it carries, rendered in the partner's own portal"],
  ["Time to first order", "Certification sandbox to production enablement; weeks, not quarters", "A joint engineering track with a shared roadmap; sequenced by product area"],
  ["Best for", "Platforms and custodians adding newer markets with minimal change to the existing stack", "Multi-asset platforms making Atlas the execution and measurement brain of their OMS"],
];

const PATH = [
  {
    t: "Scoped technical session",
    d: "Architecture, integration surfaces, and segment demand, worked through with your product and engineering leads. Not a sales demo. The session settles which option fits.",
  },
  {
    t: "FIX certification sandbox or pilot",
    d: "Option A: your test OMS session certified against the Atlas FIX 4.4 acceptor, routing to live books on simulation venues, with execution reports, drop-copy, and a position feed into your risk system. Option B: the TCA engine on a slice of your own order history, then the execution engine.",
  },
  {
    t: "Production enablement",
    d: "Live rollout with a named first client and an agreed segment, then expansion across your client base on your commercial terms.",
  },
];

export default function AtlasInfrastructurePage() {
  return (
    <div className="min-h-screen bg-atlas-bg text-atlas-white">
      <NavBar />
      <div className="mt-[68px] sticky top-[68px] z-[999]">
        <TickerStrip />
      </div>
      <main className="px-[clamp(16px,4vw,56px)] pb-16 pt-12">
        <div className="mx-auto max-w-[1180px]">
          {/* hero */}
          <div className="mb-12 max-w-[820px]">
            <SectionLabel>Atlas Infrastructure · Powered by Atlas · For Platforms and Custody Providers</SectionLabel>
            <h1 className="font-display m-0 text-[clamp(30px,4.5vw,50px)] font-extrabold leading-[1.08] tracking-tight">
              Add new markets and best-execution evidence.
              <br />
              <span style={{ color: GREEN }}>Keep your platform.</span>
            </h1>
            <p className="mb-0 mt-5 max-w-[700px] text-[15.5px] leading-relaxed text-atlas-gray">
              Atlas connects to your platform as one more FIX destination.
              Your stack stays as it is. Orders for digital assets, tokenized
              instruments and prediction markets go to the Atlas engine, which
              routes them across its venues and returns execution reports, drop
              copy and positions to your OMS and risk systems. Every order is
              measured. White-labeled under your brand, non-custodial end to
              end, and non-exclusive.
            </p>
          </div>

          {/* pillars */}
          <section className="mb-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((p) => (
              <div key={p.t} className="rounded-[14px] border border-atlas-border bg-atlas-card p-5">
                <h3 className="font-display m-0 mb-2 text-[15px] font-bold">{p.t}</h3>
                <p className="m-0 text-[12.5px] leading-relaxed text-atlas-gray">{p.d}</p>
              </div>
            ))}
          </section>

          {/* integration models */}
          <section className="mb-14">
            <div className="mb-6 max-w-[820px]">
              <SectionLabel>Two integration models</SectionLabel>
              <h2 className="font-display m-0 text-2xl font-bold">
                Loosely coupled or tightly coupled, chosen by your architecture
              </h2>
              <p className="mb-0 mt-3 text-[14px] leading-relaxed text-atlas-gray">
                Option A adds Atlas as an external execution destination over
                standard protocols and leaves the partner stack untouched.
                Option B deploys the Atlas engines inside the partner&rsquo;s
                environment, beneath the OMS, so the platform&rsquo;s own
                routing, algorithm, and measurement decisions run on Atlas.
              </p>
            </div>

            <div className="flex flex-col gap-10">
              {/* Option A — the industry-standard pattern, shown in full */}
              <div>
                <div className="mb-4 max-w-[820px]">
                  <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.12em]" style={{ color: GREEN }}>
                    Option A · Loosely coupled
                  </div>
                  <h3 className="font-display m-0 text-[20px] font-bold">
                    Atlas as an execution destination over FIX 4.4
                  </h3>
                  <p className="mb-0 mt-2 text-[13.5px] leading-relaxed text-atlas-gray">
                    The partner stack is unchanged. The OMS sends orders for
                    newer markets to the Atlas-hosted engine over FIX 4.4 or REST; Atlas
                    routes to its own venue connectivity; execution reports,
                    drop-copy, and position feeds return to the partner&rsquo;s
                    OMS and risk layer. Fastest path to a first order.
                  </p>
                </div>
                <DiagramPanel
                  src="/diagrams/integration-option-a-v2.png"
                  alt="Option A integration: front ends send orders to the partner OMS, which keeps routing to its existing venues; orders for newer markets go from the OMS to the Atlas execution engine over FIX 4.4, REST or WS; Atlas routes them to digital-asset, tokenized-instrument and prediction-market venues, works with the client's own custody and venue accounts, and returns execution reports, drop copy and positions to the OMS"
                  caption="Option A: your stack untouched; only orders for newer markets cross the boundary, and assets stay with the client or its custodian"
                  width={1440}
                  height={620}
                />
              </div>

              {/* Option B — described, not drawn. The architecture is walked
                  through in the scoped technical session rather than published. */}
              <div>
                <div className="mb-4 max-w-[820px]">
                  <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.12em]" style={{ color: GREEN }}>
                    Option B · Tightly coupled
                  </div>
                  <h3 className="font-display m-0 text-[20px] font-bold">
                    Atlas engines deployed inside your environment, beneath the OMS
                  </h3>
                  <p className="mb-0 mt-2 text-[13.5px] leading-relaxed text-atlas-gray">
                    The Atlas execution engine and TCA engine run inside the
                    partner&rsquo;s environment. The OMS delegates routing and
                    algorithm decisions over one bidirectional link and keeps its
                    own exchange managers; the TCA engine measures the
                    OMS&rsquo;s own order history from a scheduled warehouse
                    extract and serves results over REST into the partner&rsquo;s
                    portal. Nothing leaves your perimeter.
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {[
                    ["Your OMS keeps the order", "Routing and algorithm decisions are delegated; the OMS keeps its order state, its exchange managers, and its venue connectivity."],
                    ["Both engines run inside", "Execution and TCA deploy in your environment with no outbound egress required."],
                    ["Every asset class measured", "The TCA engine measures the OMS's full order history, not only what Atlas routed, rendered in your own portal."],
                  ].map(([t, d]) => (
                    <div key={t} className="rounded-[14px] border border-atlas-border bg-atlas-card p-5">
                      <h4 className="font-display m-0 mb-2 text-[14px] font-bold">{t}</h4>
                      <p className="m-0 text-[12.5px] leading-relaxed text-atlas-gray">{d}</p>
                    </div>
                  ))}
                </div>
                <p className="mb-0 mt-4 text-[12.5px] leading-relaxed text-atlas-gray-dark">
                  The Option B architecture is walked through end to end in the
                  scoped technical session, against your own stack.
                </p>
              </div>
            </div>

            {/* comparison table */}
            <div className="mt-10 overflow-x-auto rounded-[14px] border border-atlas-border bg-atlas-card">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-atlas-border">
                    <th className="px-5 py-3 text-left text-[10px] font-bold uppercase tracking-[0.12em] text-atlas-gray-dark"></th>
                    <th className="px-5 py-3 text-left text-[10px] font-bold uppercase tracking-[0.12em]" style={{ color: GREEN }}>Option A · Loosely coupled</th>
                    <th className="px-5 py-3 text-left text-[10px] font-bold uppercase tracking-[0.12em]" style={{ color: GREEN }}>Option B · Tightly coupled</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE.map(([k, a, b]) => (
                    <tr key={k} className="border-b border-atlas-border/60 align-top last:border-b-0">
                      <td className="px-5 py-3 text-[12.5px] font-semibold text-atlas-white">{k}</td>
                      <td className="px-5 py-3 text-[12.5px] leading-relaxed text-atlas-gray">{a}</td>
                      <td className="px-5 py-3 text-[12.5px] leading-relaxed text-atlas-gray">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* integration path */}
          <section className="mb-14">
            <div className="mb-6">
              <SectionLabel>The integration path</SectionLabel>
              <h2 className="font-display m-0 text-2xl font-bold">Three steps towards integration</h2>
            </div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              {PATH.map((p, i) => (
                <div key={p.t} className="rounded-[14px] border border-atlas-border bg-atlas-card p-5">
                  <div className="mb-3 flex h-7 w-7 items-center justify-center rounded-md text-[12px] font-bold" style={{ background: "rgba(34,197,94,0.12)", color: GREEN }}>
                    {i + 1}
                  </div>
                  <h3 className="font-display m-0 mb-2 text-[15px] font-bold">{p.t}</h3>
                  <p className="m-0 text-[12.5px] leading-relaxed text-atlas-gray">{p.d}</p>
                </div>
              ))}
            </div>
            <p className="mb-0 mt-5 text-[13px] leading-relaxed text-atlas-gray">
              <span className="font-semibold text-atlas-offwhite">Commercial structure:</span>{" "}
              the partner owns the client relationship and the pricing. Terms
              are scoped per partnership against the first client readout and
              discussed in the technical session.
            </p>
          </section>

          {/* CTA */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[14px] border border-atlas-border bg-atlas-card px-7 py-6">
            <div>
              <div className="font-display text-lg font-bold">
                Start with a scoped technical session.
              </div>
              <div className="mt-1 text-[13px] text-atlas-gray">
                Bring your product and engineering leads. We bring the working engine.
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/#demo" className="rounded-lg bg-atlas-accent px-5 py-2.5 text-sm font-bold text-white no-underline transition-all hover:bg-atlas-accent-light">
                Request a session
              </Link>
              <Link href="/atlas-tca" className="rounded-lg border border-atlas-border px-5 py-2.5 text-sm font-semibold text-atlas-offwhite no-underline transition-all hover:border-atlas-accent/40">
                Measurement only? Atlas TCA →
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
