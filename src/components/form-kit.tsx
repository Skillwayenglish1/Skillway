import { useState, type ReactNode } from "react";
import { useT } from "@/i18n";
import { SwButton } from "./sw-button";

const fieldBase =
  "w-full rounded-lg border border-mist bg-background px-4 py-2.5 text-sm text-navy outline-none transition-colors placeholder:text-slate/60 focus:border-primary focus:ring-2 focus:ring-primary/20";

export function Label({ htmlFor, children, required }: { htmlFor: string; children: ReactNode; required?: boolean | undefined }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-navy">
      {children}
      {required && <span className="ml-1 text-primary">*</span>}
    </label>
  );
}

export function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean | undefined;
  error?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      {children}
      {error && <p className="mt-1 text-xs font-semibold text-destructive">{error}</p>}
    </div>
  );
}

export function TextInput(props: React.ComponentProps<"input">) {
  return <input {...props} className={`${fieldBase} ${props.className ?? ""}`} />;
}

export function TextArea(props: React.ComponentProps<"textarea">) {
  return <textarea rows={4} {...props} className={`${fieldBase} ${props.className ?? ""}`} />;
}

export function Select(props: React.ComponentProps<"select">) {
  return <select {...props} className={`${fieldBase} ${props.className ?? ""}`} />;
}

export type FieldDef = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select" | "file";
  required?: boolean;
  options?: readonly { value: string; label: string }[];
  full?: boolean;
};

export function SimpleForm({
  fields,
  submitLabel,
  successMessage,
  extra,
}: {
  fields: readonly FieldDef[];
  submitLabel: string;
  successMessage: string;
  extra?: ReactNode;
}) {
  const t = useT();
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  function validate() {
    const next: Record<string, string> = {};
    for (const f of fields) {
      const v = (values[f.name] ?? "").trim();
      if (f.required && !v) next[f.name] = t.form.errors.required;
      else if (f.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) next[f.name] = t.form.errors.email;
      else if (f.type === "tel" && v && !/^[+\d][\d\s()-]{5,}$/.test(v)) next[f.name] = t.form.errors.phone;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  if (state === "done") {
    return (
      <div className="rounded-xl border border-border bg-card p-8 shadow-[var(--shadow-soft)]">
        <p className="eyebrow text-primary">{t.form.successTitle}</p>
        <p className="mt-3 text-base leading-relaxed text-slate">{successMessage}</p>
        <SwButton className="mt-6" variant="secondary" onClick={() => { setValues({}); setState("idle"); }}>
          {t.form.sendAnother}
        </SwButton>
      </div>
    );
  }

  return (
    <form
      noValidate
      className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        if (!validate()) return;
        setState("sending");
        setTimeout(() => setState("done"), 400);
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => {
          const id = `f-${f.name}`;
          const common = {
            id,
            name: f.name,
            value: values[f.name] ?? "",
            onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
              setValues((s) => ({ ...s, [f.name]: e.target.value })),
          };
          return (
            <div key={f.name} className={f.full || f.type === "textarea" ? "sm:col-span-2" : ""}>
              <Field id={id} label={f.label} required={f.required} error={errors[f.name]}>
                {f.type === "textarea" ? (
                  <TextArea {...common} />
                ) : f.type === "select" ? (
                  <Select {...common}>
                    <option value="">{t.form.select}</option>
                    {f.options?.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </Select>
                ) : f.type === "file" ? (
                  <TextInput id={id} name={f.name} type="file" accept=".pdf,.doc,.docx" />
                ) : (
                  <TextInput {...common} type={f.type ?? "text"} />
                )}
              </Field>
            </div>
          );
        })}
      </div>
      {extra && <div className="mt-6">{extra}</div>}
      <SwButton type="submit" size="lg" className="mt-8" disabled={state === "sending"}>
        {state === "sending" ? t.common.sending : submitLabel}
      </SwButton>
    </form>
  );
}
