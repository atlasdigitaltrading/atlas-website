"use client";

import { useEffect, useState } from "react";
import { EVENT, isEventLive } from "@/lib/event";
import { ANNOUNCEMENT, isAnnouncementLive } from "@/lib/announcement";
import { useNow } from "@/lib/useNow";

export function Hero() {
  const [vis, setVis] = useState(false);
  const now = useNow();
  useEffect(() => {
    const t = setTimeout(() => setVis(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-[clamp(16px,4vw,56px)] pb-20 pt-[120px]"
      style={{
        background: `radial-gradient(ellipse 80% 50% at 50% 20%, rgba(59,130,246,0.12) 0%, transparent 50%), #09090b`,
      }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(59,130,246,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.025) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 65% 65% at 50% 40%, black 15%, transparent 65%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 65% 65% at 50% 40%, black 15%, transparent 65%)",
        }}
      />

      <div
        className={`relative z-[1] w-full max-w-[880px] text-center transition-all duration-[800ms] [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
          vis ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"
        }`}
      >
        {now === null ? (
          <div className="mb-6 h-[27px]" aria-hidden />
        ) : isEventLive(now) ? (
          <a
            href={`#${EVENT.id}`}
            className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-atlas-accent/40 bg-atlas-accent/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-atlas-accent no-underline transition-colors hover:bg-atlas-accent/20"
          >
            <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-atlas-accent" />
            <span className="min-w-0 truncate">
              <span className="sm:hidden">Webinar · Dec 15, 4:30 pm ET</span>
              <span className="hidden sm:inline">Live webinar with {EVENT.cohost} · {EVENT.short}</span>
            </span>
            <span className="flex-shrink-0">
              · <span className="hidden sm:inline">Reserve your spot</span><span className="sm:hidden">Register</span> →
            </span>
          </a>
        ) : isAnnouncementLive(now) ? (
          <a
            href={ANNOUNCEMENT.href}
            className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-atlas-accent/40 bg-atlas-accent/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-atlas-accent no-underline transition-colors hover:bg-atlas-accent/20"
          >
            <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-atlas-accent" />
            <span className="min-w-0 truncate">{ANNOUNCEMENT.label} · {ANNOUNCEMENT.text}</span>
            <span className="flex-shrink-0">· {ANNOUNCEMENT.cta} →</span>
          </a>
        ) : null}
        <h1 className="font-display m-0 mb-6 text-[clamp(38px,5.2vw,68px)] font-extrabold leading-[1.08] tracking-tight text-atlas-white">
          Execution{" "}
          <span className="text-atlas-accent">Intelligence</span>
          <br />
          for Institutional Trading
        </h1>

        <p className="font-display mx-auto mb-5 max-w-[820px] text-[clamp(17px,1.8vw,24px)] font-semibold leading-snug tracking-tight text-atlas-offwhite">
          Atlas measures what every trade really costs, proves best execution
          on each firm&rsquo;s own fills, and uses that to route the next
          trade&nbsp;better.
        </p>

        <div className="mx-auto mb-6 flex max-w-[820px] flex-wrap justify-center gap-x-6 gap-y-1.5 text-[13.5px] text-atlas-gray">
          <span>
            <span className="font-semibold uppercase tracking-[0.1em] text-atlas-accent text-[11px]">Traditional markets</span>{" "}
            Equities, options, futures
          </span>
          <span>
            <span className="font-semibold uppercase tracking-[0.1em] text-atlas-accent text-[11px]">Newer markets</span>{" "}
            Digital assets, prediction markets, tokenized instruments
          </span>
        </div>

        <p className="mx-auto mb-9 max-w-[660px] text-[clamp(15px,1.4vw,18px)] leading-relaxed text-atlas-gray">
          One engine, every side of the trade. AtlasX for the buy side, Atlas
          DESK for the sell side, Atlas TCA for independent measurement, and
          Atlas Infrastructure behind partner platforms. The only trading
          models that calibrate to each firm&rsquo;s own execution flow, so
          execution gets better the more you trade.
        </p>

        <div className="flex flex-wrap justify-center gap-3.5">
          <a
            href="#demo"
            className="rounded-lg bg-atlas-accent px-8 py-3.5 text-[15px] font-bold text-white no-underline shadow-[0_0_30px_rgba(59,130,246,0.25)] transition-all hover:bg-atlas-accent-light"
          >
            Book a Demo →
          </a>
          <a
            href="#platform"
            className="rounded-lg border border-atlas-border bg-transparent px-8 py-3.5 text-[15px] font-semibold text-atlas-white no-underline transition-all hover:border-atlas-accent/50"
          >
            See the Platform
          </a>
        </div>
        <a
          href="/atlas-tca#scorecard"
          className="mt-5 inline-block text-[14px] font-semibold text-atlas-accent no-underline hover:underline"
        >
          Get your own number: the Execution Quality Scorecard →
        </a>

        <div className="mt-14 flex flex-wrap justify-center gap-[clamp(28px,5vw,60px)] border-t border-atlas-border pt-9">
          {(
            [
              { v: 48, s: "h", l: "Execution Quality Scorecard" },
              { v: 10, s: "+", l: "Algorithms + SOR & RFQ" },
              { v: 6, s: "", l: "Asset Classes" },
              { v: 25, s: "+", l: "Years Institutional Infrastructure" },
            ] as { v: number | string; s: string; l: string }[]
          ).map((s, i) => (
            <div key={i} className="text-center">
              <div className="font-display text-[clamp(26px,2.8vw,38px)] font-extrabold tracking-tight text-atlas-accent">
                {s.v}
                {s.s}
              </div>
              <div className="mt-1 text-xs font-medium text-atlas-gray-darker">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
