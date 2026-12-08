import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero, Section, Card } from "@/components/page-shell";
import { SwLink } from "@/components/sw-button";
import { PriceTag } from "@/components/bits";
import { useT } from "@/i18n";
import { en } from "@/i18n/en";
import { CAREER, ESL, PRICES, SERVICE_PATHS, usd } from "@/lib/brand";
import { Award, ClipboardCheck, Route as RouteIcon } from "lucide-react";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: en.pricing.seoTitle },
      { name: "description", content: en.pricing.seoDesc },
      { property: "og:title", content: en.pricing.seoTitle },
      { property: "og:description", content: en.pricing.seoDesc },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const t = useT();

  const plans = [
    {
      name: t.career.name,
      to: SERVICE_PATHS.career,
      price: usd(PRICES.career),
      note: t.common.perMonth,
      corporate: usd(PRICES.corporate),
      includes: [
        `${CAREER.individualPerMonth} ${t.pricing.plan.lessonsMonth}`,
        `${CAREER.speakingPerMonth} ${t.pricing.plan.speakingMonth}`,
        `${CAREER.sessionsTotal} ${t.pricing.plan.sessionsOver} ${CAREER.months} ${t.pricing.plan.months}`,
        t.common.firstLessonFree,
        t.pricing.plan.extraMaterials,
        t.pricing.plan.finalExam,
      ],
    },
    {
      name: t.esl.name,
      to: SERVICE_PATHS.esl,
      price: usd(PRICES.esl),
      note: t.common.perMonth,
      corporate: usd(PRICES.corporate),
      includes: [
        `${ESL.individualPerMonth} ${t.pricing.plan.lessonsMonth}`,
        `${ESL.speakingPerMonth} ${t.pricing.plan.speakingMonth}`,
        t.esl.durationTitle,
        t.common.firstLessonFree,
        t.pricing.plan.books,
      ],
    },
    {
      name: t.mok.name,
      to: SERVICE_PATHS.mok,
      price: usd(PRICES.mok),
      note: t.common.perDriver,
      corporate: usd(PRICES.mokCorporate),
      includes: [t.mok.purposeTitle, t.mok.priceNote],
    },
  ];

  return (
    <PageShell>
      <PageHero eyebrow={t.nav.pricing} title={t.pricing.title} sub={t.pricing.sub}>
        <SwLink to="/trial" variant="onDark" size="lg">{t.common.bookTrial}</SwLink>
        <SwLink to="/payment" variant="outlineDark" size="lg">{t.nav.payment}</SwLink>
      </PageHero>

      <Section>
        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((p, index) => {
            const Icon = [RouteIcon, Award, ClipboardCheck][index] ?? RouteIcon;
            const featured = index === 0;
            return (
            <Card key={p.name} className={`relative flex flex-col overflow-hidden p-8 ${featured ? "surface-navy border-navy lg:-translate-y-3" : ""}`}>
              {featured && <span className="absolute right-0 top-0 bg-primary px-4 py-2 font-mono text-[0.625rem] font-bold uppercase text-primary-foreground">Career focus</span>}
              <span className={`grid h-12 w-12 place-items-center rounded-lg ${featured ? "bg-background/10 text-brand-glow" : "bg-ice text-primary"}`}>
                <Icon aria-hidden="true" className="h-6 w-6" />
              </span>
              <h2 className={`mt-5 text-lg font-bold ${featured ? "text-background" : "text-navy"}`}>{p.name}</h2>
              <div className="mt-4">
                {featured ? <p className="flex items-baseline gap-2"><span className="text-3xl font-extrabold text-background">{p.price}</span><span className="text-sm text-background/70">{p.note}</span></p> : <PriceTag price={p.price} note={p.note} />}
              </div>
              {p.corporate && (
                <p className={`mt-2 text-sm ${featured ? "text-background/70" : "text-slate"}`}>
                  {t.pricing.corporate}: <span className={`font-bold ${featured ? "text-background" : "text-navy"}`}>{p.corporate}</span> {p.note}
                </p>
              )}
              <p className={`mt-6 text-xs font-bold uppercase tracking-[0.12em] ${featured ? "text-brand-glow" : "text-slate"}`}>{t.pricing.includes}</p>
              <ul className="mt-3 space-y-3">
                {p.includes.slice(0, 4).map((i) => (
                  <li key={i} className={`flex gap-3 text-sm leading-relaxed ${featured ? "text-background/80" : "text-slate"}`}>
                    <span aria-hidden="true" className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${featured ? "bg-brand-glow" : "bg-primary"}`} />
                    {i}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-2">
                <SwLink to="/payment" size="sm">{t.common.getStarted}</SwLink>
                <SwLink to={p.to} variant="secondary" size="sm">{t.common.learnMore}</SwLink>
              </div>
            </Card>
          )})}
        </div>
        <p className="mt-6 text-sm text-slate">{t.pricing.notCounted}</p>
      </Section>

      <Section tone="cloud" title={t.pricing.corporateTitle} sub={t.pricing.corporateText}>
        <div className="grid gap-0 overflow-hidden rounded-lg border border-border bg-card shadow-[var(--shadow-soft)] sm:grid-cols-3">
          {[
            { v: `${PRICES.discountPercent}%`, l: t.common.corporateDiscount },
            { v: `${PRICES.minCorporateQty}+`, l: t.common.appliesFrom },
            { v: usd(PRICES.corporate), l: `${t.pricing.corporate}${t.common.perMonth}` },
          ].map((s) => (
            <div key={s.l} className="border-b border-border p-6 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0">
              <p className="text-3xl font-extrabold text-primary">{s.v}</p>
              <p className="mt-2 text-sm text-slate">{s.l}</p>
            </div>
          ))}
        </div>
        <SwLink to="/contact" className="mt-8">{t.common.requestCorporate}</SwLink>
      </Section>
    </PageShell>
  );
}
