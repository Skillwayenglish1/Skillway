import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero, Section } from "@/components/page-shell";
import { useI18n, useT } from "@/i18n";
import { en } from "@/i18n/en";
import { CONTACT } from "@/lib/brand";
import { TERMS, type TermsBlock } from "@/lib/terms";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: en.legal.termsSeo },
      { name: "description", content: en.legal.termsNotice },
      { property: "og:title", content: en.legal.termsSeo },
      { property: "og:description", content: en.legal.termsNotice },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Block({ block }: { block: TermsBlock }) {
  if (block.kind === "p") {
    return <p className="mt-3 text-sm leading-relaxed text-slate">{block.text}</p>;
  }

  if (block.kind === "ul") {
    return (
      <ul className="mt-4 space-y-2.5">
        {block.items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate">
            <span aria-hidden className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }

  if (block.kind === "email") {
    return (
      <a
        href={`mailto:${CONTACT.email}`}
        className="mt-4 inline-flex rounded-full border border-mist bg-ice px-5 py-2.5 text-sm font-bold text-primary transition-colors hover:border-primary"
      >
        {CONTACT.email}
      </a>
    );
  }

  return (
    <div className="mt-6 border-t border-mist pt-5">
      {block.lines.map((line, i) => (
        <p key={line} className={i === 0 ? "text-sm font-bold text-navy" : "mt-1 text-sm leading-relaxed text-slate"}>
          {line}
        </p>
      ))}
    </div>
  );
}

function Page() {
  const t = useT();
  const { locale } = useI18n();
  const terms = TERMS[locale];

  return (
    <PageShell>
      <PageHero title={t.legal.termsTitle} sub={t.legal.termsNotice} />

      <Section>
        <div className="rounded-2xl border border-mist bg-ice px-6 py-5">
          <p className="font-mono text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-primary">
            {terms.entity}
          </p>
          <p className="mt-2 text-sm text-slate">{t.legal.updated}</p>
        </div>
      </Section>

      <Section tone="cloud">
        <div className="max-w-4xl">
          {terms.sections.map((s) => (
            <article key={s.n} className="border-t border-mist py-7 first:border-t-0 first:pt-0">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-bold text-primary">{String(s.n).padStart(2, "0")}</span>
                <h2 className="text-base font-extrabold text-navy uppercase sm:text-lg">{s.title}</h2>
              </div>
              {s.blocks.map((b, i) => (
                <Block key={`${s.n}-${i}`} block={b} />
              ))}
            </article>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
