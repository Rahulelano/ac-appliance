import { ChevronDown } from "lucide-react";
import { useState } from "react";

export function FAQ({ items, title = "Frequently Asked Questions" }: { items: { q: string; a: string }[]; title?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-16">
      <div className="container-tight max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center">{title}</h2>
        <div className="mt-8 space-y-3">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border rounded-xl bg-card overflow-hidden">
                <button onClick={() => setOpen(isOpen ? null : i)} className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold">
                  <span>{it.q}</span>
                  <ChevronDown className={`w-5 h-5 text-primary transition ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen && <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{it.a}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
