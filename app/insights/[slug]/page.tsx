import { DocumentRenderer } from "@keystatic/core/renderer";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { NavBar } from "@/components/NavBar";
import { reader } from "@/lib/keystatic-reader";
import { AUTHOR_BIO, formatLongDate } from "@/lib/insights";

type Props = { params: Promise<{ slug: string }> };
type BlogDocument = Parameters<typeof DocumentRenderer>[0]["document"];

export async function generateStaticParams() {
  const slugs = await reader.collections.posts.list();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata(props: Props) {
  const { slug } = await props.params;
  const post = await reader.collections.posts.read(slug);
  if (!post) return { title: "Insights" };
  const title = `${post.title} | Atlas Digital Markets`;
  const image = post.ogImage || "/og/og-home-v5.png";
  return {
    title,
    description: post.excerpt,
    alternates: { canonical: `/insights/${slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `/insights/${slug}`,
      publishedTime: post.publishedDate ?? undefined,
      authors: [post.author || AUTHOR_BIO.name],
      images: [{ url: image, width: 1200, height: 630, alt: post.title }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt, images: [image] },
  };
}

export default async function BlogPostPage(props: Props) {
  const { slug } = await props.params;
  const post = await reader.collections.posts.read(slug, {
    resolveLinkedFiles: true,
  });
  if (!post) notFound();

  /** Keystatic stores Markdoc as a top-level `Element[]`; older snippets used `{ node: { children } }`. */
  const content = post.content as unknown;
  const documentBody: BlogDocument = Array.isArray(content)
    ? (content as BlogDocument)
    : content &&
        typeof content === "object" &&
        content !== null &&
        "node" in content &&
        Array.isArray((content as { node: { children: unknown[] } }).node.children)
      ? (content as { node: { children: BlogDocument } }).node.children
      : [];

  return (
    <div className="min-h-screen bg-atlas-bg">
      <NavBar />
      <div className="h-[68px]" aria-hidden />
      <article className="mx-auto max-w-[720px] px-[clamp(16px,4vw,56px)] pb-24 pt-10">
        <Link
          href="/insights"
          className="text-sm font-semibold text-atlas-accent no-underline hover:underline"
        >
          ← All insights
        </Link>
        <br />
        <span className="mb-4 mt-6 inline-block rounded bg-[rgba(59,130,246,0.12)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-atlas-accent">
          {post.tag}
        </span>
        <h1 className="font-display text-[clamp(28px,4vw,40px)] font-extrabold leading-tight text-atlas-white">
          {post.title}
        </h1>
        <div className="mt-4 text-[15px] font-semibold text-atlas-offwhite">
          {post.author || "Kiran Pingali, CFA, Founder and CEO"}
        </div>
        <div className="mt-1.5 flex gap-4 text-sm text-atlas-gray-darker">
          <time dateTime={post.publishedDate ?? undefined}>
            {post.publishedDate ? formatLongDate(post.publishedDate) : null}
          </time>
          <span>{post.readTime}</span>
        </div>
        {post.headerImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.headerImage}
            alt={post.headerAlt || post.title}
            className="mt-10 block h-auto w-full max-w-[480px] rounded-[14px] border border-atlas-border"
          />
        ) : null}
        <div
          className={[
            "prose prose-invert mt-12 max-w-[65ch]",
            "prose-lg font-body",
            "prose-headings:font-display prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-pretty",
            "prose-h2:mt-14 prose-h2:mb-4 prose-h2:border-b prose-h2:border-atlas-border prose-h2:pb-3 prose-h2:text-atlas-white prose-h2:text-[1.35rem] sm:prose-h2:text-[1.5rem]",
            "prose-h3:mt-10 prose-h3:mb-3 prose-h3:text-atlas-offwhite prose-h3:text-[1.15rem]",
            "prose-p:leading-[1.75] prose-p:text-atlas-gray prose-p:my-5",
            "prose-a:font-medium prose-a:text-atlas-accent prose-a:no-underline hover:prose-a:underline",
            "prose-strong:font-semibold prose-strong:text-atlas-white",
            "prose-hr:my-12 prose-hr:border-atlas-border",
            "prose-blockquote:border-atlas-accent prose-blockquote:text-atlas-gray",
            "prose-em:text-atlas-gray-darker",
            "prose-table:my-8 prose-table:w-full prose-table:border-collapse prose-table:text-[0.95em]",
            "prose-thead:border-b prose-thead:border-atlas-border",
            "prose-th:px-3 prose-th:py-2 prose-th:text-left prose-th:font-semibold prose-th:text-atlas-white",
            "prose-td:border-b prose-td:border-atlas-border/50 prose-td:px-3 prose-td:py-2 prose-td:text-atlas-gray",
          ].join(" ")}
        >
          <DocumentRenderer document={documentBody} />
        </div>
        {post.sourceUrl ? (
          <p className="mt-10 text-[15px]">
            <a
              href={post.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-atlas-accent no-underline hover:underline"
            >
              {post.sourceLabel || "Read the original post on LinkedIn"} ↗
            </a>
          </p>
        ) : null}
        {post.relatedHref ? (
          <p className="mt-3 text-[15px]">
            <Link href={post.relatedHref} className="font-semibold text-atlas-accent no-underline hover:underline">
              {post.relatedLabel || "Read more"} →
            </Link>
          </p>
        ) : null}

        {/* Call to action, same on every article */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-[14px] border border-atlas-border bg-atlas-card px-6 py-5">
          <div>
            <div className="font-display text-[16px] font-bold text-atlas-white">
              What did last month&rsquo;s trading cost you?
            </div>
            <Link
              href="/?ref=scorecard#demo"
              className="mt-1 inline-block text-[14px] font-semibold text-atlas-accent no-underline hover:underline"
            >
              Talk to us about an Execution Quality Scorecard →
            </Link>
          </div>
          <Link
            href="/#demo"
            className="rounded-lg bg-atlas-accent px-5 py-2.5 text-sm font-semibold text-white no-underline transition-opacity hover:opacity-90"
          >
            Book a demo
          </Link>
        </div>

        {/* Author bio */}
        <div className="mt-10 border-t border-atlas-border pt-8">
          <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-atlas-gray-dark">
            About the author
          </div>
          <div className="mt-2 font-display text-[16px] font-bold text-atlas-white">
            {AUTHOR_BIO.name}
          </div>
          <div className="text-[13px] text-atlas-gray-darker">{AUTHOR_BIO.role}</div>
          <p className="mt-3 text-[14px] leading-relaxed text-atlas-gray">{AUTHOR_BIO.bio}</p>
          <a
            href={AUTHOR_BIO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] font-semibold text-atlas-accent no-underline hover:underline"
          >
            Follow Kiran on LinkedIn ↗
          </a>
        </div>
      </article>
      <Footer />
    </div>
  );
}
