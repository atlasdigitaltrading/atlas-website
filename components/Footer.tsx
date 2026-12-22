import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer
      className="border-t border-atlas-border px-[clamp(16px,4vw,56px)] pb-7 pt-10"
      style={{ background: "#050507" }}
    >
      <div className="mx-auto mb-6 flex max-w-[1200px] flex-wrap items-center gap-x-6 gap-y-2 border-b border-atlas-border pb-6 text-xs">
        {[
          ["AtlasX", "/atlasx"],
          ["Atlas DESK", "/atlas-desk"],
          ["Atlas TCA", "/atlas-tca"],
          ["Atlas Infrastructure", "/atlas-infrastructure"],
          ["Market Intelligence", "/intelligence"],
          ["News", "/news"],
          ["Insights", "/insights"],
        ].map(([label, href]) => (
          <a
            key={href}
            href={href}
            className="text-atlas-gray-dark no-underline transition-colors hover:text-atlas-accent"
          >
            {label}
          </a>
        ))}
      </div>
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-5">
        <div>
          <Logo size={20} />
        </div>
        <div className="flex gap-7">
          <a
            href="https://www.linkedin.com/company/atlasdigitaltrading/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Atlas Digital Markets on LinkedIn"
            className="inline-flex items-center gap-1.5 text-xs text-atlas-gray-darker no-underline transition-colors hover:text-atlas-accent"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
            </svg>
            LinkedIn
          </a>
          <a
            href="https://www.linkedin.com/in/kiran-pingali/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-atlas-gray-darker no-underline transition-colors hover:text-atlas-accent"
          >
            Founder
          </a>
          <a
            href="mailto:kiran@atlasdigitaltrading.com"
            className="text-xs text-atlas-gray-darker no-underline transition-colors hover:text-atlas-accent"
          >
            Contact
          </a>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-atlas-gray-darker">
          <span>© 2026 Atlas Digital Markets, Inc. All rights reserved.</span>
          {/* Legal links. Add Terms of Use here when that page exists. */}
          <nav aria-label="Legal" className="flex gap-4">
            <a
              href="/privacy"
              className="text-atlas-gray-darker no-underline transition-colors hover:text-atlas-accent"
            >
              Privacy Policy
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
