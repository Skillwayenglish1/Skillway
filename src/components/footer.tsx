import { Link } from "@tanstack/react-router";
import { Logo } from "./logo";
import { useT } from "@/i18n";
import { CONTACT, SOCIALS } from "@/lib/brand";

export function Footer() {
  const t = useT();
  const nav = [
    { to: "/courses", label: t.nav.courses },
    { to: "/pricing", label: t.nav.pricing },
    { to: "/methodology", label: t.nav.methodology },
    { to: "/trial", label: t.nav.trial },
    { to: "/careers", label: t.nav.careers },
    { to: "/contact", label: t.nav.contact },
  ];

  return (
    <footer className="surface-navy mt-auto">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="max-w-sm">
          <Logo variant="white" />
          <p className="mt-4 font-mono text-[0.6875rem] font-semibold tracking-[0.16em] text-white/70 uppercase">
            {t.common.tagline}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-white/70">{t.footer.about}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-bold text-white">{t.footer.navTitle}</h2>
          <ul className="mt-4 space-y-2">
            {nav.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm text-white/70 transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold text-white">{t.footer.legalTitle}</h2>
          <ul className="mt-4 space-y-2">
            <li>
              <Link to="/terms" className="text-sm text-white/70 transition-colors hover:text-white">
                {t.legal.termsTitle}
              </Link>
            </li>
            <li>
              <Link to="/privacy" className="text-sm text-white/70 transition-colors hover:text-white">
                {t.legal.privacyTitle}
              </Link>
            </li>
            <li>
              <Link to="/payment" className="text-sm text-white/70 transition-colors hover:text-white">
                {t.nav.payment}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold text-white">{t.footer.contactTitle}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={`mailto:${CONTACT.email}`} className="text-white/70 transition-colors hover:text-white">
                {CONTACT.email}
              </a>
            </li>
          </ul>
          <p className="mt-6 font-mono text-[0.625rem] font-semibold tracking-[0.16em] text-white/50 uppercase">
            {t.common.social}
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {SOCIALS.map((s) => (
              <li key={s.key}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center rounded-md border border-white/20 px-3 text-xs font-semibold text-white/80 transition-colors hover:border-white/60 hover:text-white"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 py-5 text-xs text-white/55">
          <p>© {new Date().getFullYear()} Skillway. {t.footer.rights}</p>
          <p className="font-mono tracking-[0.14em] uppercase">{t.common.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
