import type { ReactNode } from "react";
import { Header } from "./header";
import { Footer } from "./footer";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  sub,
  children,
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  children?: ReactNode;
}) {
  return (
    <section className="surface-navy relative overflow-hidden">
      <div
        aria-hidden="true"
        className="gradient-brand wedge absolute -right-20 top-0 h-full w-72 opacity-25"
      />
      <div className="container-page relative py-16 md:py-24">
        {eyebrow && <p className="eyebrow text-brand-glow">{eyebrow}</p>}
        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold leading-[1.1] text-white sm:text-4xl md:text-5xl">
          {title}
        </h1>
        {sub && <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">{sub}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}

export function Section({
  eyebrow,
  title,
  sub,
  tone = "white",
  children,
  id,
}: {
  eyebrow?: string;
  title?: string;
  sub?: string;
  tone?: "white" | "cloud" | "ice" | "navy";
  children: ReactNode;
  id?: string;
}) {
  const toneClass =
    tone === "cloud" ? "surface-cloud" : tone === "ice" ? "surface-ice" : tone === "navy" ? "surface-navy" : "bg-background";
  const dark = tone === "navy";
  return (
    <section id={id} className={`${toneClass} section-y`}>
      <div className="container-page">
        {(eyebrow || title) && (
          <div className="max-w-3xl">
            {eyebrow && <p className={`eyebrow ${dark ? "text-brand-glow" : "text-primary"}`}>{eyebrow}</p>}
            {title && (
              <h2 className={`mt-3 text-2xl font-extrabold sm:text-3xl md:text-4xl ${dark ? "text-white" : "text-navy"}`}>
                {title}
              </h2>
            )}
            {sub && <p className={`mt-4 text-base leading-relaxed ${dark ? "text-white/70" : "text-slate"}`}>{sub}</p>}
          </div>
        )}
        <div className={eyebrow || title ? "mt-10" : ""}>{children}</div>
      </div>
    </section>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] ${className}`}
    >
      {children}
    </div>
  );
}

export function Placeholder({ label }: { label: string }) {
  return (
    <div className="hairline-grid flex min-h-28 items-center justify-center rounded-xl border border-dashed border-mist bg-cloud p-6 text-center">
      <span className="text-sm font-semibold text-slate">{label}</span>
    </div>
  );
}
