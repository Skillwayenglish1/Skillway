import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero, Section } from "@/components/page-shell";
import { SimpleForm, type FieldDef } from "@/components/form-kit";
import { useT } from "@/i18n";
import { en } from "@/i18n/en";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: en.careers.seoTitle },
      { name: "description", content: en.careers.seoDesc },
      { property: "og:title", content: en.careers.seoTitle },
      { property: "og:description", content: en.careers.seoDesc },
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
    { name: "location", label: t.form.location },
    { name: "education", label: t.form.education, required: true },
    { name: "experience", label: t.form.experience, required: true },
    { name: "languages", label: t.form.languages },
    { name: "cv", label: `${t.form.cv} — ${t.form.cvHint}`, type: "file", full: true },
    { name: "message", label: t.form.additional, type: "textarea" },
  ];

  return (
    <PageShell>
      <PageHero eyebrow={t.nav.careers} title={t.careers.title} sub={t.careers.sub} />
      <Section title={t.careers.formTitle}>
        <div className="max-w-3xl">
          <SimpleForm fields={fields} submitLabel={t.common.submit} successMessage={t.form.successCareers} />
        </div>
      </Section>
    </PageShell>
  );
}
