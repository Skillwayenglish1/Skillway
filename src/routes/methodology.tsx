import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero, Section } from "@/components/page-shell";
import { ExpandableGrid } from "@/components/content-showcase";
import { SwLink } from "@/components/sw-button";
import { useT } from "@/i18n";
import { en } from "@/i18n/en";
import { useCurriculum } from "@/lib/curriculum-i18n";

export const Route = createFileRoute("/methodology")({
  head: () => ({
    meta: [
      { title: en.methodology.seoTitle },
      { name: "description", content: en.methodology.seoDesc },
      { property: "og:title", content: en.methodology.seoTitle },
      { property: "og:description", content: en.methodology.seoDesc },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const t = useT();
  const { careerOutcomes: CAREER_OUTCOMES, eslStages: ESL_STAGES } = useCurriculum();

  return (
    <PageShell>
      <PageHero eyebrow={t.nav.methodology} title={t.methodology.title} sub={t.methodology.sub} />

      {/* ─────────── Career English: Trucking Methodology ─────────── */}
      <Section
        eyebrow="01"
        title={t.methodology.careerMethodTitle}
        sub={t.methodology.careerMethodSub}
      >
        <div className="grid gap-8 lg:grid-cols-[0.35fr_1fr] lg:items-start">
          <div className="surface-navy rounded-lg p-7 lg:sticky lg:top-28">
            <p className="font-mono text-xs font-bold uppercase text-brand-glow">{t.methodology.outcomesTitle}</p>
            <p className="mt-4 text-5xl font-extrabold text-background">13</p>
            <p className="mt-2 text-sm leading-relaxed text-background/70">{t.methodology.careerPanelText}</p>
          </div>
          <ExpandableGrid
            accent="brand"
            items={CAREER_OUTCOMES}
            renderDetail={(_, index) => (
              <ul className="space-y-2">
                {(CAREER_OUTCOMES[index]?.items ?? []).map((item) => <li key={item}>• {item}</li>)}
              </ul>
            )}
          />
        </div>

        {/* DOT Officer Tasks — homework component */}
        <div className="mt-8 grid gap-5 rounded-lg border border-primary/20 bg-ice p-6 md:grid-cols-[auto_1fr] md:items-center md:p-8">
          <span className="grid h-16 w-16 place-items-center rounded-lg bg-primary font-mono text-[0.6875rem] font-bold uppercase text-primary-foreground">
            {t.methodology.homeworkLabel}
          </span>
          <div><h4 className="text-xl font-extrabold text-navy">{t.methodology.dotTitle}</h4><p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate">{t.methodology.dotText}</p></div>
        </div>
      </Section>

      {/* ─────────── ESL Methodology ─────────── */}
      <Section tone="cloud" eyebrow="02" title={t.methodology.eslMethodTitle} sub={t.methodology.eslMethodSub}>
        <div className="grid gap-8 lg:grid-cols-[0.35fr_1fr] lg:items-start">
          <div className="surface-navy rounded-lg p-7 lg:sticky lg:top-28">
            <p className="font-mono text-xs font-bold uppercase text-brand-glow">{t.methodology.eslOutcomesTitle}</p>
            <p className="mt-4 text-5xl font-extrabold text-background">06</p>
            <p className="mt-2 text-sm leading-relaxed text-background/70">{t.methodology.eslPanelText}</p>
          </div>
          <ExpandableGrid
            accent="brand"
            items={ESL_STAGES}
            renderDetail={(_, index) => (
              <ul className="space-y-2">
                {(ESL_STAGES[index]?.items ?? []).map((item) => <li key={item}>• {item}</li>)}
              </ul>
            )}
          />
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
