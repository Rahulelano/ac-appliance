import { useState } from "react";
import { z } from "zod";
import { Phone, CheckCircle2, Loader2 } from "lucide-react";
import { PHONE, PHONE_DISPLAY, WHATSAPP } from "@/data/locations";
import { services } from "@/data/services";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile"),
  service: z.string().min(2),
  city: z.string().trim().min(2, "Enter your city / area").max(80),
  message: z.string().max(500).optional(),
});

type Props = {
  defaultService?: string;
  defaultCity?: string;
  variant?: "card" | "inline";
};

export function BookingForm({ defaultService, defaultCity, variant = "card" }: Props) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse(Object.fromEntries(fd.entries()));
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => (errs[String(i.path[0])] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    const { name, phone, service, city, message } = parsed.data;
    const text = encodeURIComponent(
      `New Service Booking%0AName: ${name}%0APhone: ${phone}%0AService: ${service}%0ACity: ${city}%0AMessage: ${message ?? "-"}`
    );
    setTimeout(() => {
      window.open(`https://wa.me/${WHATSAPP}?text=${text}`, "_blank");
      setSubmitted(true);
      setLoading(false);
    }, 400);
  }

  const wrap =
    variant === "card"
      ? "bg-card border rounded-2xl p-5 md:p-6 shadow-elev"
      : "bg-background/70 backdrop-blur border rounded-2xl p-5 md:p-6";

  if (submitted) {
    return (
      <div className={wrap + " text-center"}>
        <CheckCircle2 className="w-12 h-12 mx-auto text-success" />
        <h3 className="font-display font-bold text-xl mt-3">Booking received!</h3>
        <p className="text-sm text-muted-foreground mt-1">Our team will call you within 15 minutes. For urgent help:</p>
        <a href={`tel:${PHONE}`} className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg gradient-accent text-accent-foreground font-semibold">
          <Phone className="w-4 h-4" /> Call {PHONE_DISPLAY}
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={wrap}>
      <h3 className="font-display font-bold text-lg md:text-xl">Book Service in 30 Seconds</h3>
      <p className="text-xs text-muted-foreground mt-1 mb-4">Free callback within 15 minutes • No advance payment</p>
      <div className="grid gap-3">
        <div>
          <input name="name" placeholder="Your name" className="w-full px-3 py-2.5 rounded-lg border bg-background focus:ring-2 focus:ring-ring outline-none text-sm" />
          {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
        </div>
        <div>
          <input name="phone" inputMode="numeric" maxLength={10} placeholder="10-digit mobile number" className="w-full px-3 py-2.5 rounded-lg border bg-background focus:ring-2 focus:ring-ring outline-none text-sm" />
          {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone}</p>}
        </div>
        <div>
          <select name="service" defaultValue={defaultService ?? ""} className="w-full px-3 py-2.5 rounded-lg border bg-background focus:ring-2 focus:ring-ring outline-none text-sm">
            <option value="" disabled>Select service</option>
            {services.map((s) => <option key={s.slug} value={s.name}>{s.name}</option>)}
          </select>
          {errors.service && <p className="text-xs text-destructive mt-1">{errors.service}</p>}
        </div>
        <div>
          <input name="city" defaultValue={defaultCity ?? ""} placeholder="Your city / area" className="w-full px-3 py-2.5 rounded-lg border bg-background focus:ring-2 focus:ring-ring outline-none text-sm" />
          {errors.city && <p className="text-xs text-destructive mt-1">{errors.city}</p>}
        </div>
        <textarea name="message" rows={2} placeholder="Briefly describe the issue (optional)" className="w-full px-3 py-2.5 rounded-lg border bg-background focus:ring-2 focus:ring-ring outline-none text-sm resize-none" />
        <button disabled={loading} className="mt-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg gradient-primary text-primary-foreground font-semibold shadow-soft hover:opacity-95 disabled:opacity-70">
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
          {loading ? "Sending..." : "Book Free Inspection"}
        </button>
        <a href={`tel:${PHONE}`} className="text-center text-sm text-primary font-semibold hover:underline">
          or call directly: {PHONE_DISPLAY}
        </a>
      </div>
    </form>
  );
}
