import Link from "next/link";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";

// Landing page linked from Sterling Trading Tech's second post-webinar email.
// Not in the main nav. Linked from /insights (webinar item), the Rule 611
// article, the homepage Why Now card, the Atlas TCA page and the sitemap.
// Copy is fixed by the brief; do not add copy beyond it.

const RECORDING = "https://sterlingtradingtech.wistia.com/s/hcx2asqph3uku4z";

// Set to a path under /public (e.g. "/best-execution/clip.mp4") when the
// webinar clip arrives; the section stays hidden while this is null.
const CLIP: string | null = null;

// Screenshots for "What the analysis shows". The section stays hidden while
// this list is empty.
const SAMPLE = "Sample data, for illustration.";
const SHOTS: { caption: string; note: string; images: { src: string; alt: string; w: number; h: number }[] }[] = [
  {
    caption: "Cost of every order against arrival price and NBBO",
    note: SAMPLE,
    images: [
      { src: "/best-execution/sample-headline.png", alt: "Atlas TCA headline for a sample book: orders, fills, notional, arrival slippage in basis points, fills benchmarked and fill rate.", w: 2648, h: 322 },
      { src: "/best-execution/sample-orders.png", alt: "Order-level TCA table: each order's arrival price, slippage split into spread, impact and timing, and comparison with day VWAP and the close.", w: 2457, h: 1644 },
    ],
  },
  {
    caption: "Venue and route comparison",
    note: SAMPLE,
    images: [
      { src: "/best-execution/sample-venues-routes.png", alt: "Venue and route tables: fills, notional and weighted effective spread by executing venue, and orders and weighted arrival slippage by route, with counterparties shown as Wholesaler A to D.", w: 2648, h: 1350 },
      { src: "/best-execution/sample-wholesaler-handling.png", alt: "Chart of how each wholesaler handled the flow: share internalized, routed to lit exchanges or routed elsewhere.", w: 2648, h: 604 },
    ],
  },
  {
    caption: "Markouts after the fill",
    note: SAMPLE,
    images: [
      { src: "/best-execution/sample-fills.png", alt: "Fill-level TCA table: effective spread, price versus the touch, and markouts at 1 second, 10 seconds and 60 seconds after each fill.", w: 2311, h: 1646 },
    ],
  },
  {
    caption: "The same engine on digital assets",
    note: "Live orders on AtlasX, at test sizes.",
    images: [
      { src: "/best-execution/atlasx-predicted-realized.png", alt: "AtlasX predicted versus realized implementation shortfall for each order, with the residual.", w: 1612, h: 416 },
      { src: "/best-execution/atlasx-strategies.png", alt: "AtlasX results by execution strategy: slippage, maker share, markouts and fill rate for TWAP, VWAP, IS, SOR and other strategies.", w: 1140, h: 285 },
      { src: "/best-execution/atlasx-venues.png", alt: "AtlasX results by venue: slippage, maker share and markouts on Kraken and Coinbase.", w: 1100, h: 113 },
    ],
  },
];

const description =
  "On December 18 the SEC voted to rescind Rule 611, the trade-through rule.";

export const metadata = {
  title: "Best Execution After Rule 611 | Atlas Digital Markets",
  description,
  alternates: { canonical: "/best-execution" },
  openGraph: {
    title: "Best Execution After Rule 611 | Atlas Digital Markets",
    description,
    url: "/best-execution",
    images: [{ url: "/og/og-insights-rule-611.png", width: 1200, height: 630, alt: "Best Execution After Rule 611" }],
  },
  twitter: { card: "summary_large_image", title: "Best Execution After Rule 611", description, images: ["/og/og-insights-rule-611.png"] },
};

export default function BestExecutionPage() {
  return (
    <div className="min-h-screen bg-atlas-bg">
      <NavBar />
      <div className="h-[68px]" aria-hidden />

      <main>
        <section className="px-[clamp(16px,4vw,56px)] pb-16 pt-14">
          <div className="mx-auto max-w-[760px]">
            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-atlas-accent">
              Sterling Trading Tech x Atlas Webinar
            </div>
            <h1 className="font-display mt-4 text-[clamp(32px,5vw,52px)] font-extrabold leading-[1.05] tracking-tight text-atlas-white">
              Best Execution After Rule 611
            </h1>
            <div className="mt-8 flex flex-col gap-5 text-[17px] leading-[1.7] text-atlas-gray">
              <p className="m-0">
                On December 18 the SEC voted to rescind Rule 611, the
                trade-through rule. Once the change takes effect in mid-2027,
                no rule will check automatically whether an order traded through
                a better protected price. The duty of best execution under FINRA
                Rule 5310 does not change. What changes is how a firm proves it.
              </p>
              <p className="m-0">
                On our webinar with Sterling Trading Tech, we showed how Atlas
                measures every order against the price it was owed: arrival
                price, NBBO, VWAP and markouts, by venue and by route. The
                analysis runs on each firm&rsquo;s own fills, so a
                best-execution committee sees evidence from its own trading, not
                industry averages.
              </p>
              <p className="m-0">
                US equities TCA is live, announced with Sterling Trading Tech in
                October 2026. The same engine covers digital assets and
                tokenized stocks.
              </p>
            </div>
            <a
              href={RECORDING}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-block rounded-lg bg-atlas-accent px-8 py-3.5 text-[15px] font-bold text-white no-underline shadow-[0_0_30px_rgba(59,130,246,0.25)] transition-all hover:bg-atlas-accent-light"
            >
              Watch the webinar recording ↗
            </a>
          </div>
        </section>

        {SHOTS.length > 0 ? (
        <section
          className="border-t border-atlas-border px-[clamp(16px,4vw,56px)] py-16"
          style={{ background: "linear-gradient(180deg, #0f0f12 0%, #09090b 100%)" }}
        >
          <div className="mx-auto max-w-[1200px]">
            <h2 className="font-display m-0 text-center text-[clamp(24px,3vw,34px)] font-bold text-atlas-white">
              What the analysis shows
            </h2>
            <div className="mt-10 flex flex-col gap-14">
              {SHOTS.map((g, i) => (
                <figure key={g.caption} className="m-0">
                  <figcaption className="font-display mb-4 text-[17px] font-bold text-atlas-offwhite">
                    <span className="mr-2 text-atlas-accent">{i + 1}.</span>
                    {g.caption}
                    <span className="mt-1 block text-[13px] font-normal text-atlas-gray">{g.note}</span>
                  </figcaption>
                  <div className="flex flex-col gap-4">
                    {g.images.map((im) => (
                      <a
                        key={im.src}
                        href={im.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block overflow-x-auto rounded-[10px]"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={im.src}
                          alt={im.alt}
                          width={im.w}
                          height={im.h}
                          loading="lazy"
                          className="block h-auto w-full min-w-[820px] rounded-[10px] border border-atlas-border md:min-w-0"
                        />
                      </a>
                    ))}
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </section>
        ) : null}

        {CLIP ? (
          <section className="px-[clamp(16px,4vw,56px)] py-16">
            <div className="mx-auto max-w-[900px]">
              <video src={CLIP} controls preload="metadata" className="block w-full rounded-[14px] border border-atlas-border" />
            </div>
          </section>
        ) : null}

        <section className="border-t border-atlas-border px-[clamp(16px,4vw,56px)] py-20 text-center">
          <h2 className="font-display m-0 text-[clamp(26px,3.4vw,38px)] font-bold text-atlas-white">
            See it on your own fills
          </h2>
          <Link
            href="/?ref=best-execution#demo"
            className="mt-8 inline-block rounded-lg bg-atlas-accent px-8 py-3.5 text-[15px] font-bold text-white no-underline shadow-[0_0_30px_rgba(59,130,246,0.25)] transition-all hover:bg-atlas-accent-light"
          >
            Request a demo
          </Link>
          <p className="mx-auto mb-0 mt-5 max-w-[520px] text-[14px] leading-relaxed text-atlas-gray">
            Demo requests come to Atlas. If you&rsquo;re a Sterling Trading Tech
            client, we&rsquo;ll bring in your Sterling team.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
