import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Section, Card } from "@/components/page-shell";
import { SwLink } from "@/components/sw-button";
import { useT } from "@/i18n";
import { en } from "@/i18n/en";
import { PRICES, CAREER, SERVICE_PATHS, usd } from "@/lib/brand";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: en.home.seoTitle },
      { name: "description", content: en.home.seoDesc },
      { property: "og:title", content: en.home.seoTitle },
      { property: "og:description", content: en.home.seoDesc },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const t = useT();

  const courses = [
    { name: t.career.name, price: `${usd(PRICES.career)}${t.common.perMonth}`, text: t.career.heroSub, to: SERVICE_PATHS.career },
    { name: t.esl.name, price: `${usd(PRICES.esl)}${t.common.perMonth}`, text: t.esl.heroSub, to: SERVICE_PATHS.esl },
    { name: t.mok.name, price: `${usd(PRICES.mok)}${t.common.perDriver}`, text: t.mok.heroSub, to: SERVICE_PATHS.mok },
  ];

  return (
    <PageShell>
      {/* Hero */}
      <section className="surface-navy relative overflow-hidden">
        <div aria-hidden="true" className="gradient-brand wedge absolute -right-24 top-0 h-full w-[26rem] opacity-25" />
        <div className="container-page relative grid gap-12 py-20 md:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="reveal">
            <p className="eyebrow text-brand-glow">{t.home.heroEyebrow}</p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
              {t.home.heroTitle}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">{t.home.heroSub}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <SwLink to="/trial" size="lg">{t.common.bookTrial}</SwLink>
              <SwLink to="/courses" variant="outlineDark" size="lg">{t.common.exploreCourses}</SwLink>
            </div>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-8">
              {t.home.heroStats.map((s) => (
                <div key={s.label}>
                  <dt className="text-2xl font-extrabold text-white md:text-3xl">{s.value}</dt>
                  <dd className="mt-1 text-xs leading-snug text-white/60">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm">
            <p className="eyebrow text-white/60">{t.common.firstLessonFree}</p>
            <ul className="mt-5 space-y-4">
              {[
                `${CAREER.individualPerMonth} × ${CAREER.lessonHours} h`,
                `${CAREER.speakingPerMonth} Speaking Club / month`,
                `${CAREER.sessionsTotal} sessions / ${CAREER.months} months`,
              ].map((line) => (
                <li key={line} className="flex items-center gap-3 text-sm text-white/85">
                  <span aria-hidden="true" className="gradient-brand wedge h-3 w-3 shrink-0" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Courses */}
      <Section eyebrow={t.home.coursesEyebrow} title={t.home.coursesTitle} sub={t.home.coursesSub}>
        <div className="grid gap-6 md:grid-cols-3">
          {courses.map((c) => (
            <Card key={c.name}>
              <h3 className="text-lg font-bold text-navy">{c.name}</h3>
              <p className="mt-2 font-mono text-sm font-semibold text-primary">{c.price}</p>
              <p className="mt-4 text-sm leading-relaxed text-slate">{c.text}</p>
              <Link to={c.to} className="mt-6 inline-block text-sm font-semibold text-primary hover:underline">
                {t.common.learnMore} →
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      {/* Why — asymmetric split: sticky intro + numbered index */}
      <section className="surface-navy section-y relative overflow-hidden">
        <div aria-hidden="true" className="gradient-brand wedge absolute -left-24 bottom-0 h-full w-[22rem] opacity-20" />
        <div className="container-page relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow text-brand-glow">{t.home.whyEyebrow}</p>
            <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl md:text-4xl">{t.home.whyTitle}</h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-white/70">{t.home.whySub}</p>
            <SwLink to="/methodology" variant="outlineDark" className="mt-8">
              {t.common.learnMore}
            </SwLink>
          </div>
          <ol className="border-y border-white/10">
            {t.home.why.map((w, i) => (
              <li
                key={w.title}
                className={`flex gap-6 py-7 ${i > 0 ? "border-t border-white/10" : ""}`}
              >
                <span className="mt-1 font-mono text-sm font-bold text-brand-glow">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-white">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{w.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Materials */}
      <Section eyebrow={t.home.materialsEyebrow} title={t.home.materialsTitle} sub={t.home.materialsSub}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.career.components.map((c) => (
            <Card key={c.title}>
              <h3 className="text-base font-bold text-navy">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">{c.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Process */}
      <Section tone="ice" eyebrow={t.home.processEyebrow} title={t.home.processTitle} sub={t.home.processNote}>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.home.process.map((step, i) => (
            <li key={step} className="flex gap-4 rounded-xl border border-mist bg-background p-5">
              <span className="font-mono text-sm font-bold text-primary">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-sm font-semibold text-navy">{step}</span>
            </li>
          ))}
        </ol>
      </Section>

      {/* Certificate + Corporate */}
      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-8">
            <p className="eyebrow text-primary">{t.home.certificateEyebrow}</p>
            <h2 className="mt-3 text-2xl font-extrabold text-navy">{t.home.certificateTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate">{t.home.certificateText}</p>
          </Card>
          <Card className="p-8">
            <p className="eyebrow text-primary">{t.home.corporateEyebrow}</p>
            <h2 className="mt-3 text-2xl font-extrabold text-navy">{t.home.corporateTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate">{t.home.corporateText}</p>
            <p className="mt-4 flex flex-wrap items-baseline gap-2">
              <span className="text-slate line-through">{usd(PRICES.career)}</span>
              <span className="text-xl font-extrabold text-navy">{usd(PRICES.corporate)}</span>
              <span className="text-sm text-slate">{t.common.perMonth}</span>
            </p>
            <p className="mt-1 text-xs font-semibold text-primary">
              {t.common.corporateDiscount} · {t.common.appliesFrom}
            </p>
            <SwLink to="/contact" size="sm" className="mt-6">{t.common.requestCorporate}</SwLink>
          </Card>
        </div>
      </Section>

      {/* Final CTA */}
      <Section tone="navy">
        <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold text-white md:text-4xl">{t.home.finalTitle}</h2>
            <p className="mt-3 text-white/70">{t.home.finalSub}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <SwLink to="/trial" variant="onDark" size="lg">{t.common.bookTrial}</SwLink>
            <SwLink to="/courses" variant="outlineDark" size="lg">{t.common.exploreCourses}</SwLink>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
