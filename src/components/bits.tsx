import type { ReactNode } from "react";
import { Card } from "./page-shell";

export function Bullets({ items, dark = false }: { items: readonly string[]; dark?: boolean }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((i) => (
        <li key={i} className={`flex gap-3 text-sm leading-relaxed ${dark ? "text-white/80" : "text-slate"}`}>
          <span aria-hidden="true" className="gradient-brand wedge mt-1.5 h-3 w-3 shrink-0" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export function Chips({ items }: { items: readonly string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((i) => (
        <span
          key={i}
          className="rounded-full border border-mist bg-cloud px-3 py-1.5 text-xs font-semibold text-navy"
        >
          {i}
        </span>
      ))}
    </div>
  );
}

export function Stats({ items }: { items: readonly { value: string; label: string }[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((s) => (
        <div key={s.label} className="rounded-xl border border-mist bg-background p-5">
          <p className="text-2xl font-extrabold text-navy">{s.value}</p>
          <p className="mt-1 text-xs leading-snug text-slate">{s.label}</p>
        </div>
      ))}
    </div>
  );
}

export function Features({ items }: { items: readonly { title: string; text: string }[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((c) => (
        <Card key={c.title}>
          <span aria-hidden="true" className="gradient-brand wedge block h-4 w-4" />
          <h3 className="mt-4 text-base font-bold text-navy">{c.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate">{c.text}</p>
        </Card>
      ))}
    </div>
  );
}

export function Faq({ items, title }: { items: readonly { q: string; a: string }[]; title: string }) {
  return (
    <div>
      <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">{title}</h2>
      <div className="mt-8 divide-y divide-border rounded-xl border border-border bg-card">
        {items.map((f) => (
          <details key={f.q} className="group p-5 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer items-center justify-between gap-4 text-sm font-bold text-navy">
              {f.q}
              <span aria-hidden="true" className="font-mono text-primary transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-slate">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

export function PriceTag({
  price,
  note,
  strike,
}: {
  price: string;
  note?: string;
  strike?: string;
}) {
  return (
    <p className="flex flex-wrap items-baseline gap-2">
      {strike && <span className="text-slate line-through">{strike}</span>}
      <span className="text-3xl font-extrabold text-navy">{price}</span>
      {note && <span className="text-sm text-slate">{note}</span>}
    </p>
  );
}

export function SplitPanel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card className="p-8">
      <h2 className="text-xl font-extrabold text-navy">{title}</h2>
      <div className="mt-4">{children}</div>
    </Card>
  );
}
