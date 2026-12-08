import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero, Section } from "@/components/page-shell";
import { SwLink } from "@/components/sw-button";
import { Bullets, Chips, Stats, Faq, PriceTag } from "@/components/bits";
import { useT } from "@/i18n";
import { en } from "@/i18n/en";
import { ESL, PRICES, usd } from "@/lib/brand";
import { BookOpen, CalendarRange, MessageCircleMore } from "lucide-react";
import { IconTile } from "@/components/content-showcase";

export const Route = createFileRoute("/courses/esl-english")({
  head: () => ({
    meta: [
      { title: en.esl.seoTitle },
      { name: "description", content: en.esl.seoDesc },
      { property: "og:title", content: en.esl.seoTitle },
      { property: "og:description", content: en.esl.seoDesc },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const t = useT();
  const stats = [
    { value: String(ESL.individualPerMonth), label: t.esl.statLabels.perMonth },
    { value: `${ESL.lessonHours} ${t.esl.statLabels.hour}`, label: t.esl.statLabels.perLesson },
    { value: String(ESL.speakingPerMonth), label: t.esl.statLabels.speaking },
    { value: t.common.free, label: t.esl.statLabels.trial },
  ];
  return (
    <PageShell>
      <PageHero eyebrow={t.esl.name} title={t.esl.heroTitle} sub={t.esl.heroSub}>
        <SwLink to="/trial" variant="onDark" size="lg">{t.common.bookTrial}</SwLink>
        <SwLink to="/payment" variant="outlineDark" size="lg">{t.common.getStarted}</SwLink>
      </PageHero>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="text-2xl font-extrabold text-navy">{t.common.programStructure}</h2>
            <div className="mt-6">
              <Stats items={stats} />
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
            <PriceTag price={usd(PRICES.esl)} note={t.common.perStudent + t.common.perMonth} />
            <p className="mt-2 text-sm font-semibold text-primary">{t.common.firstLessonFree}</p>
            <p className="mt-4 text-xs text-slate">{t.common.corporateDiscount} · {t.common.appliesFrom}</p>
          </div>
        </div>
      </Section>

      <Section tone="cloud">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="surface-navy rounded-lg p-8">
            <p className="font-mono text-xs font-bold uppercase text-brand-glow">{t.common.whoItIsFor}</p>
            <div className="mt-6 [&_li]:text-background/90 [&_span]:text-background/90"><Bullets items={t.esl.forWho} dark /></div>
          </div>
          <div className="rounded-lg border border-border bg-card p-8 shadow-[var(--shadow-soft)]">
            <p className="font-mono text-xs font-bold uppercase text-primary">{t.common.painPoints}</p>
            <div className="mt-6"><Bullets items={t.esl.pains} /></div>
          </div>
        </div>
      </Section>

      <Section tone="ice">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border-l-4 border-l-primary bg-card p-7 shadow-[var(--shadow-soft)]">
            <IconTile icon={BookOpen} />
            <h2 className="mt-5 text-xl font-extrabold text-navy">{t.esl.materialsTitle}</h2>
            <p className="text-sm leading-relaxed text-slate">{t.esl.materialsText}</p>
          </div>
          <div className="rounded-lg border-l-4 border-l-primary bg-card p-7 shadow-[var(--shadow-soft)]">
            <IconTile icon={MessageCircleMore} />
            <h2 className="mt-5 text-xl font-extrabold text-navy">{t.esl.focusTitle}</h2>
            <Chips items={t.esl.focus} />
          </div>
          <div className="rounded-lg border-l-4 border-l-primary bg-card p-7 shadow-[var(--shadow-soft)]">
            <IconTile icon={CalendarRange} />
            <h2 className="mt-5 text-xl font-extrabold text-navy">{t.esl.durationTitle}</h2>
            <p className="text-sm leading-relaxed text-slate">{t.esl.durationText}</p>
          </div>
        </div>
      </Section>

      <Section>
        <Faq items={t.esl.faqs} title={t.common.faq} />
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
