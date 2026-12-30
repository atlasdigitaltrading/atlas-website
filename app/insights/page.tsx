import Link from "next/link";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { SectionLabel } from "@/components/SectionLabel";
import { reader } from "@/lib/keystatic-reader";
import { EXTERNAL_INSIGHTS, formatLongDate } from "@/lib/insights";

const description =
  "Articles, press and webinars from Atlas Digital Markets on best execution, transaction cost analysis and market structure, in traditional and digital markets.";

export const metadata = {
  title: "Insights | Atlas Digital Markets",
  description,
  alternates: { canonical: "/insights" },
  openGraph: {
    title: "Insights | Atlas Digital Markets",
    description,
    url: "/insights",
    images: [{ url: "/og/og-home-v5.png", width: 1200, height: 630 }],
  },
};

type Item = {
  key: string;
  date: string;
  kind: string;
  title: string;
  summary: string;
  href: string;
  cta: string;
  external: boolean;
  readTime?: string;
};

export default async function InsightsPage() {
  const posts = await reader.collections.posts.all();
  const items: Item[] = [
    ...posts.map(({ slug, entry }) => ({
      key: slug,
      date: entry.publishedDate as string,
      kind: "Atlas Insights",
      title: entry.title as string,
      summary: entry.excerpt as string,
      href: `/insights/${slug}`,
      cta: "Read",
      external: false,
      readTime: entry.readTime as string,
    })),
    ...EXTERNAL_INSIGHTS.map((x) => ({ key: x.href, ...x, external: true })),
  ];
  // Newest first; on the same day our own article leads.
  items.sort((a, b) => b.date.localeCompare(a.date) || Number(a.external) - Number(b.external));

  return (
    <div className="min-h-screen bg-atlas-bg">
      <NavBar />
      <div className="h-[68px]" aria-hidden />
      <main className="mx-auto max-w-[800px] px-[clamp(16px,4vw,56px)] pb-24 pt-10">
        <SectionLabel>Insights</SectionLabel>
        <SectionHeading>Best execution, measured</SectionHeading>
        <p className="mt-4 text-atlas-gray">
          Articles, press and webinars on best execution, transaction cost
          analysis and market structure, across traditional and digital markets.
        </p>
        <ul className="mt-12 flex list-none flex-col gap-8 p-0">
          {items.map((it) => (
            <li key={it.key} className="border-b border-atlas-border pb-8">
              <div className="mb-2 flex flex-wrap items-center gap-3 text-[11px] text-atlas-gray-darker">
                <span
                  className={`inline-block rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    it.external
                      ? "bg-[rgba(167,139,250,0.12)] text-atlas-purple"
                      : "bg-[rgba(59,130,246,0.12)] text-atlas-accent"
                  }`}
                >
                  {it.kind}
                </span>
                <span>{formatLongDate(it.date)}</span>
                {it.readTime ? <span>{it.readTime}</span> : null}
              </div>
              {it.href.startsWith("http") ? (
                <a href={it.href} target="_blank" rel="noopener noreferrer" className="group block no-underline">
                  <h2 className="font-display text-xl font-bold text-atlas-white group-hover:text-atlas-accent">{it.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-atlas-gray">{it.summary}</p>
                  <span className="mt-3 inline-block text-sm font-semibold text-atlas-accent">{it.cta} ↗</span>
                </a>
              ) : (
                <Link href={it.href} className="group block no-underline">
                  <h2 className="font-display text-xl font-bold text-atlas-white group-hover:text-atlas-accent">{it.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-atlas-gray">{it.summary}</p>
                  <span className="mt-3 inline-block text-sm font-semibold text-atlas-accent">{it.cta} →</span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </div>
  );
}
