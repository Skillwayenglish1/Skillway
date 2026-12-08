import type { LucideIcon } from "lucide-react";
import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

type Accent = "brand" | "teal" | "coral" | "gold";

const accents: Record<Accent, { line: string; soft: string; text: string }> = {
  brand: { line: "border-l-primary", soft: "bg-ice", text: "text-primary" },
  teal: { line: "border-l-teal", soft: "bg-teal-soft", text: "text-teal" },
  coral: { line: "border-l-coral", soft: "bg-coral-soft", text: "text-coral" },
  gold: { line: "border-l-gold", soft: "bg-gold-soft", text: "text-gold" },
};

export function IconTile({ icon: Icon, accent = "brand" }: { icon: LucideIcon; accent?: Accent }) {
  const tone = accents[accent];
  return (
    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg ${tone.soft} ${tone.text}`}>
      <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={2} />
    </span>
  );
}

export function ExpandableGrid({
  items,
  renderDetail,
  accent,
}: {
  items: readonly { title: string; label?: string }[];
  renderDetail: (item: { title: string; label?: string }, index: number) => ReactNode;
  accent?: Accent;
}) {
  const tones: Accent[] = accent ? [accent] : ["brand", "teal", "coral", "gold"];
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => {
        const accent = tones[index % tones.length] ?? "brand";
        const tone = accents[accent];
        return (
          <details
            key={`${item.title}-${index}`}
            className={`group border-l-4 ${tone.line} rounded-lg border-y border-r border-border bg-card shadow-[var(--shadow-soft)] transition-all duration-300 open:shadow-[var(--shadow-lift)]`}
          >
            <summary className="grid min-h-24 cursor-pointer list-none grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 p-5 [&::-webkit-details-marker]:hidden">
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg font-mono text-xs font-bold ${tone.soft} ${tone.text}`}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0">
                {item.label && <span className={`block font-mono text-[0.6875rem] font-bold uppercase ${tone.text}`}>{item.label}</span>}
                <span className="mt-1 block text-sm font-bold leading-snug text-navy">{item.title}</span>
              </span>
              <ChevronDown aria-hidden="true" className={`h-4 w-4 shrink-0 transition-transform group-open:rotate-180 ${tone.text}`} />
            </summary>
            <div className="border-t border-border px-5 py-4 text-sm leading-relaxed text-slate animate-in fade-in duration-300">
              {renderDetail(item, index)}
            </div>
          </details>
        );
      })}
    </div>
  );
}