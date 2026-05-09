import { Link } from "react-router-dom";
import { Phone, ShieldCheck, Clock, Award, Wrench, Sparkles, BadgeCheck, Users } from "lucide-react";
import heroSupport from "@/assets/hero-support.jpg";
import { PHONE, PHONE_DISPLAY, BUSINESS_NAME, districts } from "@/data/locations";
import { services } from "@/data/services";
import { BookingForm } from "@/components/site/BookingForm";
import { ServiceGrid } from "@/components/site/ServiceGrid";
import { Testimonials } from "@/components/site/Testimonials";
import { FAQ } from "@/components/site/FAQ";
import { SchemaJsonLd, localBusinessSchema, faqSchema } from "@/components/site/Schema";

const homeFaqs = [
  { q: "Which appliances do you service in Tamil Nadu?", a: "We repair Air Conditioners, Refrigerators, Washing Machines, LED & Smart TVs, Water Purifiers (RO/UV/UF) and Kitchen Chimneys for every major brand." },
  { q: "Do you offer same-day service?", a: "Yes. For bookings made before 2 PM we attempt same-day visits in all major Tamil Nadu cities." },
  { q: "How much does a service visit cost?", a: "Inspection charges start at ₹199 and are fully waived if you proceed with the repair through us. Final repair pricing is confirmed before any work begins." },
  { q: "Are your technicians certified and verified?", a: "All our technicians are factory-trained, ID-verified and background checked. They wear uniforms and carry tool kits with genuine spares." },
  { q: "Do you give warranty on repairs?", a: "Yes — every repair includes a written 30 to 90 day service warranty plus the manufacturer warranty on replaced parts." },
  { q: "Which districts of Tamil Nadu do you cover?", a: "We cover all 38 districts of Tamil Nadu including Chennai, Coimbatore, Madurai, Salem, Trichy, Tirunelveli, Vellore, Erode, Tiruppur and more." },
];

export default function HomePage() {
  return (
    <>
      <SchemaJsonLd json={[localBusinessSchema(), faqSchema(homeFaqs)]} />
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,white_0%,transparent_55%)] opacity-15" />
        <div className="container-tight relative grid lg:grid-cols-2 gap-10 items-center pt-12 pb-16 md:py-20 text-primary-foreground">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" /> Serving 38 Districts of Tamil Nadu
            </span>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl mt-4 leading-tight">
              Fast & Trusted Home Appliance Repair Services Across <span className="text-accent">Tamil Nadu</span>
            </h1>
            <p className="mt-4 text-base md:text-lg text-primary-foreground/90 max-w-xl">
              Expert technicians for AC, Refrigerator, Washing Machine, LED TV, Water Purifier & Chimney services. Same-day visit, transparent pricing, written warranty.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#book" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl gradient-accent text-accent-foreground font-bold shadow-accent hover:scale-[1.03] transition">
                <Wrench className="w-5 h-5" /> Book Service
              </a>
              <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-primary font-bold shadow-soft hover:scale-[1.03] transition">
                <Phone className="w-5 h-5" /> Call {PHONE_DISPLAY}
              </a>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3 max-w-md">
              {[
                { icon: Clock, label: "Same Day Service" },
                { icon: ShieldCheck, label: "90-Day Warranty" },
                { icon: Award, label: "4.9★ Rated" },
              ].map((b, i) => (
                <div key={i} className="flex flex-col items-center text-center bg-white/10 backdrop-blur rounded-xl py-3 px-2">
                  <b.icon className="w-5 h-5 text-accent" />
                  <span className="text-xs mt-1 font-semibold">{b.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 gradient-accent blur-3xl opacity-30 rounded-full" />
            <div className="relative rounded-3xl overflow-hidden shadow-elev border-4 border-white/20">
              <img src={heroSupport} alt="Customer support executive ready to take your appliance service call" width={1280} height={1280} className="w-full h-auto object-cover" fetchPriority="high" />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-card text-foreground rounded-2xl shadow-elev px-4 py-3 flex items-center gap-3 float-y">
              <div className="w-10 h-10 rounded-full grid place-items-center gradient-primary text-primary-foreground"><Users className="w-5 h-5" /></div>
              <div>
                <div className="font-bold text-sm">25,000+ Happy Homes</div>
                <div className="text-xs text-muted-foreground">across Tamil Nadu</div>
              </div>
            </div>
            <div className="hidden md:flex absolute -top-4 -right-4 bg-card text-foreground rounded-2xl shadow-elev px-4 py-3 items-center gap-3">
              <BadgeCheck className="w-6 h-6 text-success" />
              <div>
                <div className="font-bold text-sm">Verified Technicians</div>
                <div className="text-xs text-muted-foreground">ID & background checked</div>
              </div>
            </div>
          </div>
        </div>
        {/* Phone bar */}
        <div className="bg-accent text-accent-foreground">
          <div className="container-tight py-3 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-sm font-semibold">
            <span>📞 24/7 Booking Helpline:</span>
            <a href={`tel:${PHONE}`} className="text-lg font-extrabold hover:underline">{PHONE_DISPLAY}</a>
            <span className="hidden sm:inline">• Same-day visit • No advance payment</span>
          </div>
        </div>
      </section>

      {/* Booking + service grid */}
      <section id="book" className="py-16 bg-secondary/40">
        <div className="container-tight grid lg:grid-cols-[1fr_420px] gap-10 items-start">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide uppercase">Why choose us</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">Tamil Nadu's most trusted multi-brand appliance experts</h2>
            <p className="text-muted-foreground mt-3">
              From a single AC service in Anna Nagar to RO maintenance in Coimbatore and chimney installation in Madurai — we bring factory-grade workmanship to your doorstep with honest local pricing.
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {[
                { t: "Same-day service", d: "Most repairs completed in a single visit" },
                { t: "Genuine spare parts", d: "OEM parts with bill and manufacturer warranty" },
                { t: "Transparent pricing", d: "Upfront quote, zero hidden charges" },
                { t: "Verified technicians", d: "ID-checked, uniformed and trained" },
                { t: "Service warranty", d: "30 to 90 day written warranty" },
                { t: "All Tamil Nadu", d: "Service in every district and major city" },
              ].map((f, i) => (
                <div key={i} className="bg-card border rounded-xl p-4 shadow-soft">
                  <div className="w-9 h-9 rounded-lg gradient-primary text-primary-foreground grid place-items-center mb-2"><BadgeCheck className="w-5 h-5" /></div>
                  <div className="font-semibold">{f.t}</div>
                  <div className="text-sm text-muted-foreground">{f.d}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:sticky lg:top-24">
            <BookingForm />
          </div>
        </div>
      </section>

      <ServiceGrid subtitle="Single visit. Genuine parts. Written warranty." />

      {/* How it works */}
      <section className="py-16 bg-secondary/40">
        <div className="container-tight">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl md:text-4xl font-bold">How it works</h2>
            <p className="text-muted-foreground mt-2">Booking your repair takes less than 30 seconds.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-5">
            {[
              { t: "Book", d: "Call or fill the form" },
              { t: "Confirm", d: "Free callback in 15 min" },
              { t: "Repair", d: "Same-day visit & fix" },
              { t: "Warranty", d: "Up to 90 days written" },
            ].map((s, i) => (
              <div key={i} className="bg-card border rounded-2xl p-6 shadow-soft text-center">
                <div className="w-12 h-12 mx-auto rounded-full gradient-accent text-accent-foreground grid place-items-center font-extrabold text-lg shadow-accent">{i + 1}</div>
                <h3 className="font-display font-bold mt-3">{s.t}</h3>
                <p className="text-sm text-muted-foreground mt-1">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="py-14">
        <div className="container-tight text-center">
          <h2 className="text-2xl md:text-3xl font-bold">Brands we expertly repair</h2>
          <p className="text-muted-foreground mt-2 text-sm">Authorised-grade service for every major manufacturer</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            {["LG","Samsung","Whirlpool","Bosch","IFB","Daikin","Voltas","Blue Star","Hitachi","Sony","Mi","Kent","Aquaguard","Faber","Elica","Godrej","Haier","Panasonic","Carrier","TCL"].map((b) => (
              <span key={b} className="px-4 py-2 rounded-lg bg-secondary border text-sm font-semibold">{b}</span>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      {/* Districts */}
      <section className="py-16">
        <div className="container-tight">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-3xl md:text-4xl font-bold">Service across all Tamil Nadu districts</h2>
            <p className="text-muted-foreground mt-2">Tap your district for local pricing, same-day availability and city-specific service info.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
            {districts.map((d) => (
              <Link key={d.slug} to={`/districts/${d.slug}`}
                className="px-3 py-2.5 rounded-lg bg-card border text-sm font-semibold hover:border-primary hover:text-primary hover:shadow-soft transition text-center">
                {d.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FAQ items={homeFaqs} />

      {/* Final CTA */}
      <section className="py-16">
        <div className="container-tight">
          <div className="rounded-3xl gradient-hero p-8 md:p-12 text-primary-foreground text-center shadow-elev">
            <h2 className="font-display font-extrabold text-3xl md:text-4xl">Need an urgent appliance repair?</h2>
            <p className="mt-3 text-primary-foreground/90">Talk to a service expert in 60 seconds. Free advice, instant booking.</p>
            <div className="mt-6 flex flex-wrap gap-3 justify-center">
              <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-primary font-bold shadow-soft"><Phone className="w-5 h-5" /> Call {PHONE_DISPLAY}</a>
              <a href="#book" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl gradient-accent text-accent-foreground font-bold shadow-accent">Book Online</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
