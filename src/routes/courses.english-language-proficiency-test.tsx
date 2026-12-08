import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero, Section, Card } from "@/components/page-shell";
import { SwLink } from "@/components/sw-button";
import { Bullets, Features, PriceTag } from "@/components/bits";
import { useT } from "@/i18n";
import { en } from "@/i18n/en";
import { PRICES, usd } from "@/lib/brand";
import { useCurriculum } from "@/lib/curriculum-i18n";
import { AudioLines, BadgeCheck, ClipboardCheck, MessagesSquare, Radio, ShieldCheck, Truck, Waypoints } from "lucide-react";
import { IconTile } from "@/components/content-showcase";

export const Route = createFileRoute("/courses/english-language-proficiency-test")({
  head: () => ({
    meta: [
      { title: en.mok.seoTitle },
      { name: "description", content: en.mok.seoDesc },
      { property: "og:title", content: en.mok.seoTitle },
      { property: "og:description", content: en.mok.seoDesc },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const t = useT();
  const { elpAreas: ELP_AREAS, elpValueProps: ELP_VALUE_PROPS } = useCurriculum();
  return (
    <PageShell>
      <PageHero eyebrow={t.mok.name} title={t.mok.heroTitle} sub={t.mok.heroSub}>
        <SwLink to="/contact" variant="onDark" size="lg">{t.common.requestAssessment}</SwLink>
        <SwLink to="/payment" variant="outlineDark" size="lg">{t.common.getStarted}</SwLink>
      </PageHero>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="text-2xl font-extrabold text-navy">{t.mok.purposeTitle}</h2>
            <p className="mt-4 text-base leading-relaxed text-slate">{t.mok.purposeText}</p>
            <p className="mt-4 text-base leading-relaxed text-slate">{t.mok.fmcsaText}</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
            <PriceTag price={usd(PRICES.mok)} note={t.common.perDriver} />
            <p className="mt-3 flex flex-wrap items-baseline gap-2 text-sm text-slate">
              <span className="font-bold text-navy">{usd(PRICES.mokCorporate)}</span>
              <span>{t.common.perDriver} · {t.common.corporateDiscount}</span>
            </p>
            <p className="mt-3 text-sm text-slate">{t.common.appliesFrom}</p>
          </div>
        </div>
      </Section>

      <Section tone="cloud" title={t.mok.whyTitle}>
        <div className="grid gap-4 lg:grid-cols-5">
          {ELP_VALUE_PROPS.map((item, index) => {
            const Icon = [ClipboardCheck, Truck, AudioLines, Radio, BadgeCheck][index] ?? ClipboardCheck;
            return <div key={item.title} className="rounded-lg border border-border bg-card p-5 shadow-[var(--shadow-soft)]"><IconTile icon={Icon} /><h3 className="mt-4 text-sm font-bold text-navy">{item.title}</h3><p className="mt-2 text-xs leading-relaxed text-slate">{item.text}</p></div>;
          })}
        </div>
      </Section>

      <Section title={t.mok.evaluatesTitle}>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ELP_AREAS.map((a, index) => {
            const Icon = [AudioLines, MessagesSquare, Truck, ClipboardCheck, Radio, Waypoints, ShieldCheck, BadgeCheck][index] ?? BadgeCheck;
            return <Card key={a} className="p-5 bg-ice">
              <span className="flex items-start gap-3 text-sm font-semibold text-navy">
                <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                {a}
              </span>
            </Card>;
          })}
        </div>
      </Section>

      <Section tone="ice" title={t.mok.painsTitle}>
        <Bullets items={t.mok.pains} />
      </Section>

      <Section title={t.mok.howTitle}>
        <Features items={t.mok.how} />
      </Section>

      <Section tone="navy">
        <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold text-white">{t.home.corporateTitle}</h2>
            <p className="mt-3 text-white/70">{t.home.corporateText}</p>
          </div>
          <SwLink to="/contact" variant="onDark" size="lg">{t.common.requestCorporate}</SwLink>
        </div>
      </Section>
    </PageShell>
  );
}
