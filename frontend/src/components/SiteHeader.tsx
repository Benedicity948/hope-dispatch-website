import { useState } from "react";
import { navigationLinks } from "../data/landing";
import { Brand, Container } from "./ui";

export default function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <div className="flex min-h-[34px] items-center justify-center gap-2.5 bg-hope-navy px-4 py-2 text-center text-[10px] font-semibold tracking-wide text-blue-50">
        <span className="h-1.5 w-1.5 rounded-full bg-rose-400 ring-4 ring-rose-300/15" />
        Building a more connected patient transfer experience in Lagos
      </div>
      <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/95 backdrop-blur-md">
        <Container className="flex h-[76px] items-center justify-between">
          <Brand />
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-9 md:flex"
          >
            {navigationLinks.map((link) => (
              <a
                className="text-[13px] font-semibold text-slate-600 transition hover:text-hope-blue"
                href={link.href}
                key={link.href}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            className="hidden min-h-10 items-center rounded-lg bg-hope-blue px-4 text-xs font-bold text-white shadow-lg shadow-blue-900/10 transition hover:-translate-y-0.5 hover:bg-blue-700 md:inline-flex"
            href="#pilot"
          >
            Explore the pilot
          </a>
          <button
            aria-controls="mobile-navigation"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="grid h-10 w-10 place-content-center gap-1.5 rounded-lg border border-slate-200 text-hope-navy md:hidden"
            onClick={() => setMobileMenuOpen((open) => !open)}
            type="button"
          >
            <span
              className={`h-0.5 w-[18px] rounded bg-current transition ${
                mobileMenuOpen ? "translate-y-1 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-[18px] rounded bg-current transition ${
                mobileMenuOpen ? "-translate-y-1 -rotate-45" : ""
              }`}
            />
          </button>
        </Container>
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="absolute inset-x-0 top-full grid gap-1 border-b border-slate-100 bg-white px-5 py-3 shadow-xl shadow-hope-navy/5 md:hidden"
            id="mobile-navigation"
          >
            {[...navigationLinks, { label: "Explore the pilot", href: "#pilot" }].map(
              (link) => (
                <a
                  className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-hope-blue"
                  href={link.href}
                  key={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ),
            )}
          </nav>
        )}
      </header>
    </>
  );
}
