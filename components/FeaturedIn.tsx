import { FEATURED_IN } from "@/lib/insights";

// Press strip directly under the hero. Text only: we have no license to use
// publication logos.
export function FeaturedIn() {
  return (
    <section
      aria-label="Press"
      className="border-y border-atlas-border px-[clamp(16px,4vw,56px)] py-5"
      style={{ background: "#0c0c0f" }}
    >
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-center">
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-atlas-gray-dark">
          As featured in
        </span>
        <a
          href={FEATURED_IN.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex flex-wrap items-baseline justify-center gap-x-3 no-underline"
        >
          <span className="font-display text-[19px] font-bold tracking-tight text-atlas-white group-hover:text-atlas-accent">
            Traders Magazine
          </span>
          <span className="text-[13px] text-atlas-gray group-hover:text-atlas-accent">
            Outlook 2027: Kiran Pingali, Atlas Digital Markets ↗
          </span>
        </a>
      </div>
    </section>
  );
}
