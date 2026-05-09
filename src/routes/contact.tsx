import { Phone, MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import { PHONE, PHONE_DISPLAY, WHATSAPP } from "@/data/locations";
import { BookingForm } from "@/components/site/BookingForm";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

export default function ContactPage() {
  return (
    <section className="container-tight py-12">
      <Breadcrumbs items={[{ label: "Contact" }]} />
      <h1 className="text-3xl md:text-5xl font-bold">Get in touch</h1>
      <p className="text-muted-foreground mt-3 max-w-2xl">Call, WhatsApp or fill the booking form — we will get back to you in under 15 minutes.</p>
      <div className="mt-10 grid lg:grid-cols-2 gap-10 items-start">
        <div className="space-y-4">
          <a href={`tel:${PHONE}`} className="flex items-center gap-4 p-5 rounded-2xl border bg-card shadow-soft hover:shadow-elev transition">
            <div className="w-12 h-12 rounded-xl gradient-accent text-accent-foreground grid place-items-center"><Phone className="w-6 h-6" /></div>
            <div>
              <div className="text-xs text-muted-foreground font-semibold">Call us 24/7</div>
              <div className="font-bold text-lg">{PHONE_DISPLAY}</div>
            </div>
          </a>
          <a href={`https://wa.me/${WHATSAPP}`} className="flex items-center gap-4 p-5 rounded-2xl border bg-card shadow-soft hover:shadow-elev transition">
            <div className="w-12 h-12 rounded-xl bg-success text-success-foreground grid place-items-center"><MessageCircle className="w-6 h-6" /></div>
            <div>
              <div className="text-xs text-muted-foreground font-semibold">WhatsApp</div>
              <div className="font-bold text-lg">Chat with us instantly</div>
            </div>
          </a>
          <a href="mailto:hello@tnappliancecare.in" className="flex items-center gap-4 p-5 rounded-2xl border bg-card shadow-soft">
            <div className="w-12 h-12 rounded-xl gradient-primary text-primary-foreground grid place-items-center"><Mail className="w-6 h-6" /></div>
            <div>
              <div className="text-xs text-muted-foreground font-semibold">Email</div>
              <div className="font-bold">hello@tnappliancecare.in</div>
            </div>
          </a>
          <div className="p-5 rounded-2xl border bg-card grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <div className="font-semibold text-sm">Service area</div>
                <div className="text-sm text-muted-foreground">All 38 districts of Tamil Nadu</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <div className="font-semibold text-sm">Working hours</div>
                <div className="text-sm text-muted-foreground">Mon-Sun, 8 AM – 9 PM</div>
              </div>
            </div>
          </div>
        </div>
        <BookingForm />
      </div>
    </section>
  );
}
