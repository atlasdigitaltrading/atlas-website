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
          ["Insights", "/blog"],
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
            className="text-xs text-atlas-gray-darker no-underline transition-colors hover:text-atlas-accent"
          >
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
