import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Logo } from "./logo";
import { SwLink } from "./sw-button";
import { useI18n, LOCALES, DICTS, type Locale } from "@/i18n";
import { cn } from "@/lib/utils";

export function Header() {
  const { t, locale, setLocale } = useI18n();
  const [open, setOpen] = useState(false);

  const links = [
    { to: "/courses", label: t.nav.courses },
    { to: "/pricing", label: t.nav.pricing },
    { to: "/methodology", label: t.nav.methodology },
    { to: "/careers", label: t.nav.careers },
    { to: "/contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="container-page grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3 lg:flex lg:justify-between">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-md px-3 py-2 text-sm font-semibold tracking-[0.02em] text-slate transition-colors hover:bg-secondary hover:text-navy"
              activeProps={{ className: "text-navy bg-secondary" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/payment"
            className="hidden rounded-md px-3 py-2 text-sm font-semibold tracking-[0.02em] text-slate transition-colors hover:bg-secondary hover:text-navy md:inline-flex"
          >
            {t.nav.payment}
          </Link>
          <LangSwitcher locale={locale} setLocale={setLocale} />
          <SwLink to="/trial" size="sm" className="hidden sm:inline-flex">
            {t.common.bookTrialShort}
          </SwLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? t.nav.close : t.nav.open}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-border text-navy lg:hidden"
          >
            <span className="sr-only">{t.nav.menu}</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <><path d="M3 6h18" /><path d="M3 12h18" /><path d="M3 18h18" /></>}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="container-page flex flex-col py-3" aria-label="Mobile">
            {[{ to: "/", label: t.nav.home }, ...links, { to: "/payment", label: t.nav.payment }, { to: "/trial", label: t.nav.trial }].map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-3 text-base font-semibold text-navy hover:bg-secondary"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

function LangSwitcher({ locale, setLocale }: { locale: Locale; setLocale: (l: Locale) => void }) {
  return (
    <div
      role="group"
      aria-label={DICTS[locale].nav.language}
      className="flex items-center rounded-lg border border-border p-0.5"
    >
      {LOCALES.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLocale(l)}
          aria-pressed={l === locale}
          className={cn(
            "rounded-md px-2 py-1 font-mono text-[0.6875rem] font-semibold tracking-[0.08em] transition-colors",
            l === locale ? "bg-navy text-white" : "text-slate hover:bg-secondary hover:text-navy",
          )}
        >
          {DICTS[l].meta.short}
        </button>
      ))}
    </div>
  );
}
