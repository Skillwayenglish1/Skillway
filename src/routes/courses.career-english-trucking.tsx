import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero, Section, Card } from "@/components/page-shell";
import { SwLink } from "@/components/sw-button";
import { Stats, Features, Faq, PriceTag, SplitPanel } from "@/components/bits";
import { useT } from "@/i18n";
import { en } from "@/i18n/en";
import { PRICES, usd } from "@/lib/brand";
import { useCurriculum } from "@/lib/curriculum-i18n";
import { ExpandableGrid } from "@/components/content-showcase";
import { Truck, Briefcase, Building2, MapPin, type LucideIcon } from "lucide-react";

export const Route = createFileRoute("/courses/career-english-trucking")({
  head: () => ({
    meta: [
      { title: en.career.seoTitle },
      { name: "description", content: en.career.seoDesc },
      { property: "og:title", content: en.career.seoTitle },
      { property: "og:description", content: en.career.seoDesc },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const t = useT();
  const { lessonGroups: LESSON_GROUPS } = useCurriculum();
  return (
    <PageShell>
      <PageHero eyebrow={t.career.name} title={t.career.heroTitle} sub={t.career.heroSub}>
        <SwLink to="/trial" variant="onDark" size="lg">{t.common.bookTrial}</SwLink>
        <SwLink to="/payment" variant="outlineDark" size="lg">{t.common.getStarted}</SwLink>
      </PageHero>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <p className="text-lg leading-relaxed text-slate">{t.career.value}</p>
          <div className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
            <PriceTag price={usd(PRICES.career)} note={t.common.perMonth} />
            <p className="mt-2 text-sm font-semibold text-primary">{t.common.firstLessonFree}</p>
            <p className="mt-4 text-xs text-slate">{t.common.corporateDiscount} · {t.common.appliesFrom}</p>
          </div>
        </div>
      </Section>

      <Section tone="cloud" title={t.common.whoItIsFor}>
        <AudienceGrid items={t.career.forWho} />
      </Section>

      <Section tone="ice" title={t.common.programStructure} sub={t.career.structureNote}>
        <Stats items={t.career.structure} />
      </Section>

      <Section title={t.career.assessmentTitle}>
        <p className="max-w-3xl text-base leading-relaxed text-slate">{t.career.assessmentText}</p>
      </Section>

      <Section tone="cloud" title={t.career.componentsTitle}>
        <Features items={t.career.components} />
      </Section>

      <Section tone="cloud" title={t.career.lessonsTitle} sub={t.career.lessonsSub}>
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="surface-navy rounded-lg p-6"><p className="text-3xl font-extrabold text-background">36</p><p className="mt-1 text-sm text-background/70">{t.career.statLessons}</p></div>
          <div className="surface-navy rounded-lg p-6"><p className="text-3xl font-extrabold text-background">12</p><p className="mt-1 text-sm text-background/70">{t.career.statChapters}</p></div>
          <div className="surface-navy rounded-lg p-6"><p className="text-3xl font-extrabold text-background">03</p><p className="mt-1 text-sm text-background/70">{t.career.statPerChapter}</p></div>
        </div>
        <ExpandableGrid
          items={LESSON_GROUPS.map((group) => ({ title: group.title, label: group.range }))}
          renderDetail={(_, index) => LESSON_GROUPS[index]?.text ?? ""}
          accent="brand"
        />
      </Section>

      <Section>
        <Card className="border-l-4 border-l-primary p-8">
          <span className="gradient-brand inline-block rounded-md px-3 py-1 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-white">
            {t.methodology.homeworkLabel}
          </span>
          <h3 className="mt-4 text-xl font-extrabold text-navy">{t.methodology.dotTitle}</h3>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate">{t.methodology.dotText}</p>
        </Card>
      </Section>

      <Section tone="ice">
        <div className="grid gap-6 lg:grid-cols-2">
          <SplitPanel title={t.career.scheduleTitle}>
            <p className="text-sm leading-relaxed text-slate">{t.career.scheduleText}</p>
          </SplitPanel>
          <SplitPanel title={t.home.certificateTitle}>
            <p className="text-sm leading-relaxed text-slate">{t.home.certificateText}</p>
          </SplitPanel>
        </div>
      </Section>

      <Section>
        <Faq items={t.career.faqs} title={t.common.faq} />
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

const AUDIENCE_ICONS: LucideIcon[] = [Truck, Briefcase, Building2, MapPin];

function AudienceGrid({ items }: { items: string[] }) {
  return (
    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-mist bg-mist shadow-[var(--shadow-soft)] md:grid-cols-2">
      {items.map((text, i) => {
        const dark = i % 2 === 1;
        const Icon = AUDIENCE_ICONS[i]!;
        return (
          <div
            key={text}
            className={`group relative flex flex-col justify-between p-8 transition-colors sm:p-10 ${
              dark ? "surface-navy" : "bg-white"
            }`}
          >
            <div>
              <div
                className={`mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                  dark
                    ? "border-primary text-primary group-hover:scale-110"
                    : "border-primary text-primary group-hover:bg-primary group-hover:text-white"
                }`}
              >
                <Icon className="h-6 w-6" strokeWidth={2} />
              </div>
              <p className={`text-lg font-bold leading-snug sm:text-xl ${dark ? "text-white" : "text-navy"}`}>
                {text}
              </p>
            </div>
            <span
              className={`mt-8 self-end font-mono text-5xl font-black opacity-20 sm:text-6xl ${
                dark ? "text-white" : "text-slate"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
          </div>
        );
      })}
    </div>
  );
}
