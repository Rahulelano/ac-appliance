import { Link, useParams } from "react-router-dom";
import { CheckCircle2, Phone, Wrench, Star, MapPin } from "lucide-react";
import { getService, services } from "@/data/services";
import { districts, PHONE, PHONE_DISPLAY } from "@/data/locations";
import { BookingForm } from "@/components/site/BookingForm";
import { FAQ } from "@/components/site/FAQ";
import { Testimonials } from "@/components/site/Testimonials";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { SchemaJsonLd, faqSchema, localBusinessSchema } from "@/components/site/Schema";

export default function ServicePage() {
  const { service: serviceSlug } = useParams();
  const service = getService(serviceSlug || "");

  if (!service) {
    return (
      <div className="container-tight py-20 text-center">
        Service not found. <Link to="/" className="text-primary underline">Go home</Link>
      </div>
    );
  }

  return (
    <>
      <SchemaJsonLd
        json={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.name,
            areaServed: "Tamil Nadu, India",
            provider: localBusinessSchema(),
            description: service.intro,
          },
          faqSchema(service.faqs),
        ]}
      />
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-95" />
        <div className="container-tight relative py-12 md:py-16 text-primary-foreground grid lg:grid-cols-[1.2fr_1fr] gap-10 items-center">
          <div>
            <Breadcrumbs items={[{ label: "Services" }, { label: service.name }]} />
            <span className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-bold uppercase tracking-wide">Doorstep Service</span>
            <h1 className="font-display font-extrabold text-3xl md:text-5xl mt-3">{service.name} in Tamil Nadu</h1>
            <p className="mt-3 text-primary-foreground/90 max-w-2xl">{service.tagline}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#book" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl gradient-accent text-accent-foreground font-bold shadow-accent"><Wrench className="w-4 h-4" /> Book Service</a>
              <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-primary font-bold"><Phone className="w-4 h-4" /> {PHONE_DISPLAY}</a>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-elev border-4 border-white/20">
            <img src={service.image} alt={service.name} width={1024} height={768} className="w-full h-auto object-cover" />
          </div>
        </div>
      </section>

      {/* Intro & content */}
      <section className="py-14">
        <div className="container-tight grid lg:grid-cols-[1fr_400px] gap-10 items-start">
          <article className="prose-content">
            <p className="text-lg leading-relaxed">{service.intro}</p>
            <h2 className="text-2xl md:text-3xl font-bold mt-8">Why book {service.name} with TN Appliance Care</h2>
            <ul className="grid sm:grid-cols-2 gap-3 mt-4">
              {service.benefits.map((b, i) => (
                <li key={i} className="flex gap-2 items-start"><CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" /><span>{b}</span></li>
              ))}
            </ul>

            <h2 className="text-2xl md:text-3xl font-bold mt-10">Everything you need to know about {service.name}</h2>
            {service.details.map((p, i) => (
              <p key={i} className="mt-4 leading-relaxed text-foreground/85">{p}</p>
            ))}

            <h2 className="text-2xl md:text-3xl font-bold mt-10">Our 5-step service process</h2>
            <ol className="mt-4 space-y-3">
              {service.process.map((p, i) => (
                <li key={i} className="flex gap-3 bg-card border rounded-xl p-4 shadow-soft">
                  <span className="w-8 h-8 shrink-0 rounded-full gradient-accent text-accent-foreground grid place-items-center font-bold">{i + 1}</span>
                  <div>
                    <h3 className="font-semibold">{p.title}</h3>
                    <p className="text-sm text-muted-foreground">{p.desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h2 className="text-2xl md:text-3xl font-bold mt-10">Brands we service</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {service.brands.map((b) => (
                <span key={b} className="px-3 py-1.5 rounded-lg bg-secondary border text-sm font-semibold">{b}</span>
              ))}
            </div>

            <h2 className="text-2xl md:text-3xl font-bold mt-10">{service.name} across Tamil Nadu</h2>
            <p className="text-muted-foreground mt-2">Tap your district for local pricing & same-day booking:</p>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
              {districts.slice(0, 18).map((d) => (
                <Link key={d.slug} to={`/services/${service.slug}/${d.slug}`}
                  className="px-3 py-2 rounded-lg border bg-card hover:border-primary hover:text-primary text-sm font-semibold inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> {service.name.split(" ")[0]} in {d.name}
                </Link>
              ))}
            </div>
            <Link to="/districts" className="mt-3 inline-block text-primary font-semibold">View all 38 districts →</Link>

            <h2 className="text-2xl md:text-3xl font-bold mt-10">Other services you may need</h2>
            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              {services.filter((x) => x.slug !== service.slug).slice(0, 4).map((x) => (
                <Link key={x.slug} to={`/services/${x.slug}`} className="flex items-center gap-3 p-3 rounded-xl border bg-card hover:border-primary hover:shadow-soft transition">
                  <img src={x.image} alt={x.name} width={80} height={60} className="w-16 h-12 rounded-lg object-cover" loading="lazy" />
                  <div>
                    <div className="font-semibold text-sm">{x.name}</div>
                    <div className="text-xs text-muted-foreground line-clamp-1">{x.tagline}</div>
                  </div>
                </Link>
              ))}
            </div>
          </article>
          <aside id="book" className="lg:sticky lg:top-24">
            <BookingForm defaultService={service.name} />
            <div className="mt-4 bg-accent/10 border border-accent/40 rounded-2xl p-4 text-center">
              <div className="flex justify-center gap-1 text-accent">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-sm mt-1 font-semibold">4.9★ from 2,500+ verified Google reviews</p>
            </div>
          </aside>
        </div>
      </section>

      <Testimonials />
      <FAQ items={service.faqs} />
    </>
  );
}
