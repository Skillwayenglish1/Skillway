import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero, Section, Card } from "@/components/page-shell";
import { SimpleForm, type FieldDef } from "@/components/form-kit";
import { SwAnchor } from "@/components/sw-button";
import { useT } from "@/i18n";
import { en } from "@/i18n/en";
import { CONTACT, SOCIALS } from "@/lib/brand";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: en.contact.seoTitle },
      { name: "description", content: en.contact.seoDesc },
      { property: "og:title", content: en.contact.seoTitle },
      { property: "og:description", content: en.contact.seoDesc },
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
    { name: "phone", label: t.form.phone, type: "tel" },
    { name: "company", label: `${t.form.company} (${t.common.optional})` },
    {
      name: "course",
      label: t.form.course,
      type: "select",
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
    { name: "message", label: t.form.message, type: "textarea", required: true },
  ];

  return (
    <PageShell>
      <PageHero eyebrow={t.nav.contact} title={t.contact.title} sub={t.contact.sub} />

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <h2 className="mb-6 text-2xl font-extrabold text-navy">{t.contact.formTitle}</h2>
            <SimpleForm fields={fields} submitLabel={t.common.submit} successMessage={t.form.successGeneric} />
          </div>
          <div className="space-y-6">
            <Card className="p-6">
              <h2 className="text-lg font-bold text-navy">{t.contact.directTitle}</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.1em] text-slate">{t.common.email}</dt>
                  <dd>
                    <a href={`mailto:${CONTACT.email}`} className="font-semibold text-primary hover:underline">
                      {CONTACT.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.1em] text-slate">{t.common.social}</dt>
                  <dd className="mt-1 flex flex-wrap gap-2">
                    {SOCIALS.map((s) => (
                      <a
                        key={s.key}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-mist px-3 py-1.5 text-xs font-semibold text-navy hover:border-primary hover:text-primary"
                      >
                        {s.label}
                      </a>
                    ))}
                  </dd>
                </div>
              </dl>
            </Card>
            <Card className="p-6">
              <h2 className="text-lg font-bold text-navy">{t.contact.corporateTitle}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate">{t.contact.corporateText}</p>
            </Card>
            <Card className="surface-navy p-6">
              <h2 className="text-lg font-bold text-white">{t.contact.directCtaTitle}</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{t.contact.directCtaText}</p>
              <SwAnchor
                href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Skillway enquiry")}`}
                variant="onDark"
                size="md"
                className="mt-5 w-full"
              >
                {t.contact.directCtaButton}
              </SwAnchor>
            </Card>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
