import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero, Section, Card } from "@/components/page-shell";
import { SimpleForm, type FieldDef } from "@/components/form-kit";
import { useT } from "@/i18n";
import { en } from "@/i18n/en";

export const Route = createFileRoute("/trial")({
  head: () => ({
    meta: [
      { title: en.trial.seoTitle },
      { name: "description", content: en.trial.seoDesc },
      { property: "og:title", content: en.trial.seoTitle },
      { property: "og:description", content: en.trial.seoDesc },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const t = useT();
  const fields: FieldDef[] = [
    { name: "name", label: t.form.fullName, required: true },
    { name: "email", label: t.form.email, type: "email", required: true },
    { name: "phone", label: t.form.phone, type: "tel", required: true },
    { name: "country", label: t.form.country },
    {
      name: "intent",
      label: t.trial.intent,
      type: "select",
      required: true,
      options: [
        { value: "trial", label: t.trial.intents.trial },
        { value: "assessment", label: t.trial.intents.assessment },
        { value: "info", label: t.trial.intents.info },
      ],
    },
    {
      name: "course",
      label: t.form.course,
      type: "select",
      required: true,
      options: [
        { value: "career", label: t.career.name },
        { value: "esl", label: t.esl.name },
        { value: "mok", label: t.mok.name },
      ],
    },
    {
      name: "contactMethod",
      label: t.form.contactMethod,
      type: "select",
      options: [
        { value: "email", label: t.form.methods.email },
        { value: "phone", label: t.form.methods.phone },
        { value: "whatsapp", label: t.form.methods.whatsapp },
        { value: "telegram", label: t.form.methods.telegram },
      ],
    },
    { name: "time", label: t.form.preferredTime },
    { name: "message", label: t.form.message, type: "textarea" },
  ];

  return (
    <PageShell>
      <PageHero eyebrow={t.common.firstLessonFree} title={t.trial.title} sub={t.trial.sub} />

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <h2 className="mb-6 text-2xl font-extrabold text-navy">{t.trial.formTitle}</h2>
            <SimpleForm fields={fields} submitLabel={t.common.submit} successMessage={t.form.successTrial} />
          </div>
          <div className="space-y-6">
            <Card className="p-6">
              <h2 className="text-lg font-bold text-navy">{t.trial.assessmentTitle}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate">{t.trial.assessmentText}</p>
            </Card>
            <Card className="p-6">
              <h2 className="text-lg font-bold text-navy">{t.trial.nextTitle}</h2>
              <ol className="mt-4 space-y-3">
                {t.trial.next.map((n, i) => (
                  <li key={n} className="flex gap-3 text-sm text-slate">
                    <span className="font-mono text-xs font-bold text-primary">{String(i + 1).padStart(2, "0")}</span>
                    {n}
                  </li>
                ))}
              </ol>
            </Card>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
