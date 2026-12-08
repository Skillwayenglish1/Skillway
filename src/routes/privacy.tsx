import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero, Section } from "@/components/page-shell";
import { useI18n, useT } from "@/i18n";
import { en } from "@/i18n/en";
import { CONTACT } from "@/lib/brand";
import { PRIVACY_POLICY, type PrivacyBlock, type PrivacyPolicy } from "@/lib/privacy-policy";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: en.legal.privacySeo },
      { name: "description", content: en.legal.privacyNotice },
      { property: "og:title", content: en.legal.privacySeo },
      { property: "og:description", content: en.legal.privacyNotice },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Block({ block, policy }: { block: PrivacyBlock; policy: PrivacyPolicy }) {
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

  if (block.kind === "table") {
    const h = policy.tableHead;
    return (
      <>
        <div className="mt-5 hidden overflow-hidden rounded-xl border border-mist md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-ice">
                <th className="px-4 py-3 font-bold text-navy">{h.category}</th>
                <th className="px-4 py-3 font-bold text-navy">{h.collect}</th>
                <th className="px-4 py-3 font-bold text-navy">{h.why}</th>
                <th className="px-4 py-3 font-bold text-navy">{h.retention}</th>
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.category} className="border-t border-mist align-top">
                  <td className="px-4 py-3 font-semibold text-navy">{row.category}</td>
                  <td className="px-4 py-3 text-slate">{row.collect}</td>
                  <td className="px-4 py-3 text-slate">{row.why}</td>
                  <td className="px-4 py-3 text-slate">{row.retention}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="mt-5 space-y-3 md:hidden">
          {block.rows.map((row) => (
            <li key={row.category} className="rounded-xl border border-mist p-4">
              <p className="text-sm font-bold text-navy">{row.category}</p>
              <dl className="mt-2 space-y-1.5 text-sm">
                <div>
                  <dt className="text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-primary">{h.collect}</dt>
                  <dd className="text-slate">{row.collect}</dd>
                </div>
                <div>
                  <dt className="text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-primary">{h.why}</dt>
                  <dd className="text-slate">{row.why}</dd>
                </div>
                <div>
                  <dt className="text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-primary">{h.retention}</dt>
                  <dd className="text-slate">{row.retention}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </>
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
  const policy = PRIVACY_POLICY[locale];

  return (
    <PageShell>
      <PageHero title={t.legal.privacyTitle} sub={t.legal.privacyNotice} />

      <Section>
        <div className="rounded-2xl border border-mist bg-ice px-6 py-5">
          <p className="font-mono text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-primary">
            {policy.entity}
          </p>
          <p className="mt-2 text-sm text-slate">{t.legal.updated}</p>
        </div>
      </Section>

      <Section tone="cloud">
        <div className="max-w-4xl">
          {policy.sections.map((s) => (
            <article key={s.n} className="border-t border-mist py-7 first:border-t-0 first:pt-0">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-bold text-primary">{String(s.n).padStart(2, "0")}</span>
                <h2 className="text-base font-extrabold text-navy uppercase sm:text-lg">{s.title}</h2>
              </div>
              {s.blocks.map((b, i) => (
                <Block key={`${s.n}-${i}`} block={b} policy={policy} />
              ))}
            </article>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
