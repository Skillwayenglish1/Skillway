import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero, Section, Card } from "@/components/page-shell";
import { SwButton } from "@/components/sw-button";
import { Field, TextInput, Select, TextArea } from "@/components/form-kit";
import { useT } from "@/i18n";
import { en } from "@/i18n/en";
import { PRICES, usd, type ServiceKey } from "@/lib/brand";

export const Route = createFileRoute("/payment")({
  head: () => ({
    meta: [
      { title: en.payment.seoTitle },
      { name: "description", content: en.payment.seoDesc },
      { property: "og:title", content: en.payment.seoTitle },
      { property: "og:description", content: en.payment.seoDesc },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const t = useT();
  const [service, setService] = useState<ServiceKey | "">("");
  const [qty, setQty] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [method, setMethod] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const unit = service ? PRICES[service] : 0;
  const eligible = service !== "mok" && service !== "" && qty >= PRICES.minCorporateQty;
  const corporatePrice = service === "mok" ? PRICES.mokCorporate : unit * (1 - PRICES.discountPercent / 100);

  const serviceName: Record<ServiceKey, string> = {
    career: t.career.name,
    esl: t.esl.name,
    mok: t.mok.name,
  };

  const ready =
    service !== "" &&
    qty > 0 &&
    name.trim() !== "" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    phone.trim() !== "";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ready) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <PageShell>
        <PageHero eyebrow={t.nav.payment} title={t.payment.successTitle} sub={t.payment.successSub} />
        <Section>
          <Card className="mx-auto max-w-2xl p-8 text-center">
            <p className="text-slate">{t.form.successGeneric}</p>
            <SwButton variant="secondary" className="mt-6" onClick={() => setSubmitted(false)}>
              {t.form.sendAnother}
            </SwButton>
          </Card>
        </Section>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <PageHero eyebrow={t.nav.payment} title={t.payment.title} sub={t.payment.sub} />

      <Section>
        <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <Card className="p-6 sm:p-8">
              <p className="eyebrow text-primary">{t.payment.step1}</p>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field id="svc" label={t.form.selectService} required>
                  <Select id="svc" value={service} onChange={(e) => setService(e.target.value as ServiceKey | "")}>
                    <option value="">{t.form.select}</option>
                    <option value="career">{t.career.name}</option>
                    <option value="esl">{t.esl.name}</option>
                    <option value="mok">{t.mok.name}</option>
                  </Select>
                </Field>
                <Field id="qty" label={t.form.quantity} required>
                  <TextInput
                    id="qty"
                    type="number"
                    min={1}
                    value={qty}
                    onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                  />
                </Field>
              </div>
            </Card>

            <Card className="p-6 sm:p-8">
              <p className="eyebrow text-primary">{t.payment.step2}</p>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field id="pname" label={t.form.fullName} required>
                  <TextInput id="pname" value={name} onChange={(e) => setName(e.target.value)} />
                </Field>
                <Field id="pemail" label={t.form.email} required>
                  <TextInput id="pemail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </Field>
                <Field id="pphone" label={t.form.phone} required>
                  <TextInput id="pphone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
                </Field>
                <Field id="pcompany" label={`${t.form.company} (${t.common.optional})`}>
                  <TextInput id="pcompany" value={company} onChange={(e) => setCompany(e.target.value)} />
                </Field>
                <Field id="pmethod" label={t.form.contactMethod}>
                  <Select id="pmethod" value={method} onChange={(e) => setMethod(e.target.value)}>
                    <option value="">{t.form.select}</option>
                    <option value="email">{t.form.methods.email}</option>
                    <option value="phone">{t.form.methods.phone}</option>
                    <option value="whatsapp">{t.form.methods.whatsapp}</option>
                    <option value="telegram">{t.form.methods.telegram}</option>
                  </Select>
                </Field>
                <Field id="pmessage" label={`${t.form.message} (${t.common.optional})`}>
                  <TextArea id="pmessage" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} />
                </Field>
              </div>
            </Card>
          </div>

          <Card className="h-fit p-6 sm:p-8 lg:sticky lg:top-24">
            <p className="eyebrow text-primary">{t.payment.summary}</p>
            <h2 className="mt-3 text-xl font-extrabold text-navy">{t.payment.pricingTitle}</h2>
            <p className="mt-2 text-sm text-slate">{t.payment.pricingSub}</p>

            <dl className="mt-6 space-y-3 text-sm">
              <Row label={t.payment.service} value={service ? serviceName[service] : "—"} />
              <Row label={t.payment.quantity} value={String(qty)} />
              <Row label={t.payment.unitPrice} value={service ? usd(unit) : "—"} />
              {eligible && (service as string) !== "mok" && (
                <Row label={t.payment.discount} value={`${usd(corporatePrice)} ${t.common.perStudent + t.common.perMonth}`} accent />
              )}
              {service === "mok" && qty >= PRICES.minCorporateQty && (
                <Row label={t.payment.corporateRate} value={`${usd(PRICES.mokCorporate)} ${t.common.perDriver}`} accent />
              )}
            </dl>

            <div className="mt-6 border-t border-border pt-5 text-sm text-slate">
              <p>{t.payment.noPayment}</p>
            </div>

            <SwButton type="submit" size="lg" className="mt-6 w-full" disabled={!ready}>
              {t.payment.submit}
            </SwButton>
            {!ready && <p className="mt-3 text-xs text-slate">{t.payment.payDisabled}</p>}
          </Card>
        </form>
      </Section>
    </PageShell>
  );
}

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-slate">{label}</dt>
      <dd className={`text-right font-semibold ${accent ? "text-primary" : "text-navy"}`}>{value}</dd>
    </div>
  );
}
