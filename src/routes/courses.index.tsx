import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHero, Section, Card } from "@/components/page-shell";
import { SwLink } from "@/components/sw-button";
import { useT } from "@/i18n";
import { en } from "@/i18n/en";
import { PRICES, SERVICE_PATHS, usd } from "@/lib/brand";

export const Route = createFileRoute("/courses/")({
  head: () => ({
    meta: [
      { title: en.courses.seoTitle },
      { name: "description", content: en.courses.seoDesc },
      { property: "og:title", content: en.courses.seoTitle },
      { property: "og:description", content: en.courses.seoDesc },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const t = useT();

  const cards = [
    {
      name: t.career.name,
      to: SERVICE_PATHS.career,
      price: `${usd(PRICES.career)}${t.common.perMonth}`,
      text: t.career.heroSub,
      points: ["3 months program", "42 sessions", t.common.firstLessonFree],
    },
    {
      name: t.esl.name,
      to: SERVICE_PATHS.esl,
      price: `${usd(PRICES.esl)}${t.common.perMonth}`,
      text: t.esl.heroSub,
      points: [t.esl.durationTitle, "12 + 2 sessions / month", t.common.firstLessonFree],
    },
    {
      name: t.mok.name,
      to: SERVICE_PATHS.mok,
      price: `${usd(PRICES.mok)}${t.common.perDriver}`,
      text: t.mok.heroSub,
      points: [t.mok.purposeTitle, t.mok.priceNote],
    },
  ];

  const rows: [string, string, string, string][] = [
    [t.courses.table.price, `${usd(PRICES.career)}${t.common.perMonth}`, `${usd(PRICES.esl)}${t.common.perMonth}`, `${usd(PRICES.mok)}${t.common.perDriver}`],
    [t.courses.table.format, "Individual + Speaking Club", "Individual + Speaking Club", "Assessment"],
    [t.courses.table.duration, "3 months", t.esl.durationTitle, "—"],
    [t.courses.table.lessons, "12 / month", "12 / month", "—"],
    [t.courses.table.speaking, "2 / month", "2 / month", "—"],
    [t.courses.table.trial, t.common.free, t.common.free, "—"],
    [t.courses.table.audience, "Truck drivers", "General learners", "Trucking companies"],
  ];

  return (
    <PageShell>
      <PageHero eyebrow={t.common.tagline} title={t.courses.title} sub={t.courses.sub}>
        <SwLink to="/trial" variant="onDark" size="lg">{t.common.bookTrial}</SwLink>
        <SwLink to="/pricing" variant="outlineDark" size="lg">{t.common.viewPricing}</SwLink>
      </PageHero>

      <Section>
        <div className="grid gap-6 lg:grid-cols-3">
          {cards.map((c) => (
            <Card key={c.name} className="flex flex-col">
              <h2 className="text-lg font-bold text-navy">{c.name}</h2>
              <p className="mt-2 font-mono text-sm font-semibold text-primary">{c.price}</p>
              <p className="mt-4 text-sm leading-relaxed text-slate">{c.text}</p>
              <ul className="mt-5 space-y-2">
                {c.points.map((p) => (
                  <li key={p} className="flex gap-2 text-sm text-slate">
                    <span aria-hidden="true" className="gradient-brand wedge mt-1.5 h-2.5 w-2.5 shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
              <Link to={c.to} className="mt-6 inline-block text-sm font-semibold text-primary hover:underline">
                {t.common.learnMore} →
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="cloud" title={t.courses.compare}>
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full min-w-[42rem] text-left text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="p-4 font-bold text-navy">{t.courses.table.feature}</th>
                <th className="p-4 font-bold text-navy">{t.career.name}</th>
                <th className="p-4 font-bold text-navy">{t.esl.name}</th>
                <th className="p-4 font-bold text-navy">{t.mok.name}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((r) => (
                <tr key={r[0]}>
                  <td className="p-4 font-semibold text-navy">{r[0]}</td>
                  <td className="p-4 text-slate">{r[1]}</td>
                  <td className="p-4 text-slate">{r[2]}</td>
                  <td className="p-4 text-slate">{r[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section tone="navy">
        <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="text-3xl font-extrabold text-white">{t.home.finalTitle}</h2>
          <SwLink to="/trial" variant="onDark" size="lg">{t.common.bookTrial}</SwLink>
        </div>
      </Section>
    </PageShell>
  );
}
