"use client";

import Image from "next/image";
import { EVENT, isEventLive } from "@/lib/event";
import { useNow } from "@/lib/useNow";

export function EventBanner() {
  const now = useNow();
  if (now === null || !isEventLive(now)) return null;
  return (
    <section
      id={EVENT.id}
      className="scroll-mt-28 px-[clamp(16px,4vw,56px)] py-14"
      style={{
        background:
          "radial-gradient(60% 120% at 20% 50%, rgba(59,130,246,0.14), transparent 60%), #0f0f12",
        borderTop: "1px solid #27272a",
        borderBottom: "1px solid #27272a",
      }}
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-8 md:grid-cols-[280px_1fr] lg:grid-cols-[320px_1fr]">
        <a href={EVENT.register} target="_blank" rel="noopener noreferrer" className="justify-self-center md:justify-self-start">
          <Image
            src={EVENT.image}
            alt="Live webinar, Sterling Trading Tech and Atlas Digital Markets: The Great Market Shift, What's Next for Trading in 2027. Tuesday, December 15, 2026, 4:30 pm ET. Speakers Mike Baradas and Keith Cacciola of Sterling Trading Tech and Kiran Pingali of Atlas Digital Markets."
            width={1080}
            height={1440}
            unoptimized
            className="h-auto w-full max-w-[320px] rounded-[14px] border border-atlas-border shadow-[0_16px_50px_rgba(0,0,0,0.45)]"
          />
        </a>
        <div>
          <div className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-atlas-accent">
            Live webinar · {EVENT.when}
          </div>
          <h2 className="font-display m-0 text-[clamp(26px,3.2vw,40px)] font-extrabold leading-tight tracking-tight text-atlas-white">
            The Great Market Shift: What&rsquo;s Next for Trading in 2027
          </h2>
          <p className="mb-0 mt-4 max-w-[660px] text-[15px] leading-relaxed text-atlas-gray">
            U.S. stocks now trade on exchanges 23 hours a day. Tokenized
            securities venues trade them around the clock. And the SEC has
            proposed rescinding the rule that kept orders from trading through
            a better protected price. The broker&rsquo;s duty of best execution
            stays, and each firm will have to measure its own execution, on its
            own orders.
          </p>
          <p className="mb-0 mt-3 max-w-[660px] text-[15px] leading-relaxed text-atlas-gray">
            Kiran Pingali, Founder and CEO of Atlas, joins Mike Baradas and
            Keith Cacciola of Sterling Trading Tech to cover the Regulation NMS
            proposal, order data, AI, transaction cost analysis and overnight
            trading, and what firms can do now to prepare.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={EVENT.register}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-atlas-accent px-6 py-3 text-[14px] font-bold text-white no-underline shadow-[0_0_28px_rgba(59,130,246,0.3)] transition-all hover:bg-atlas-accent-light"
            >
              Reserve your spot →
            </a>
            <span className="text-[12px] text-atlas-gray-dark">
              With {EVENT.cohost}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
