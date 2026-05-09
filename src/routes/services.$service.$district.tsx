import { Link, useParams } from "react-router-dom";
import { getService } from "@/data/services";
import { getDistrict, PHONE, PHONE_DISPLAY } from "@/data/locations";
import { BookingForm } from "@/components/site/BookingForm";
import { FAQ } from "@/components/site/FAQ";
import { Testimonials } from "@/components/site/Testimonials";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { SchemaJsonLd, faqSchema, localBusinessSchema } from "@/components/site/Schema";
import { CheckCircle2, MapPin, Phone, Wrench, Clock } from "lucide-react";

export default function ComboPage() {
  const { service: serviceSlug, district: districtSlug } = useParams();
  const service = getService(serviceSlug || "");
  const district = getDistrict(districtSlug || "");

  if (!service || !district) {
    return <div className="container-tight py-20 text-center">Page not found.</div>;
  }

  const title = `${service.short} in ${district.name}`;
  const faqs = [
    { q: `How fast can you do ${service.short.toLowerCase()} in ${district.name}?`, a: `For bookings made before 2 PM we attempt same-day ${service.short.toLowerCase()} visits anywhere in ${district.name}. Evening slots are also available.` },
    { q: `Do you charge a visit fee in ${district.name}?`, a: `A small inspection charge applies for the first visit, fully waived if you proceed with the repair. The repair quote is shared upfront before any work.` },
    { q: `What ${district.name} areas do you cover?`, a: `All major neighbourhoods of ${district.name}${district.cities.length ? `, including ${district.cities.map((c) => c.name).join(", ")},` : ""} plus nearby ${district.nearby.join(", ")}.` },
    { q: `Is the ${service.short.toLowerCase()} warranty valid in ${district.name}?`, a: `Yes — every ${service.short.toLowerCase()} job in ${district.name} comes with a written 30 to 90 day service warranty.` },
    ...service.faqs.slice(0, 3),
  ];

  return (
    <>
      <SchemaJsonLd
        json={[
          localBusinessSchema({ areaServed: `${district.name}, Tamil Nadu` }),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: title,
            areaServed: `${district.name}, Tamil Nadu`,
            provider: localBusinessSchema(),
            description: `${service.short} in ${district.name} with same-day visit and written warranty.`,
          },
          faqSchema(faqs),
        ]}
      />
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-95" />
        <div className="container-tight relative py-12 md:py-16 text-primary-foreground grid lg:grid-cols-[1.2fr_1fr] gap-10 items-center">
          <div>
            <Breadcrumbs items={[
              { label: "Services" },
              { label: service.name, to: `/services/${service.slug}` },
              { label: district.name },
            ]} />
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-bold"><MapPin className="w-3.5 h-3.5" /> {district.name}, Tamil Nadu</span>
            <h1 className="font-display font-extrabold text-3xl md:text-5xl mt-3">{title}</h1>
            <p className="mt-3 max-w-2xl text-primary-foreground/90">{service.tagline} Same-day visit available across {district.name} and nearby {district.nearby.join(", ")}.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#book" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl gradient-accent text-accent-foreground font-bold shadow-accent"><Wrench className="w-4 h-4" /> Book Now</a>
              <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-primary font-bold"><Phone className="w-4 h-4" /> {PHONE_DISPLAY}</a>
            </div>
            <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success text-success-foreground text-sm font-semibold"><Clock className="w-4 h-4" /> Same-day {service.short.toLowerCase()} in {district.name}</div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-elev border-4 border-white/20">
            <img src={service.image} alt={title} width={1024} height={768} className="w-full h-auto object-cover" />
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container-tight grid lg:grid-cols-[1fr_400px] gap-10 items-start">
          <article>
            <h2 className="text-2xl md:text-3xl font-bold">Trusted {service.short} in {district.name}</h2>
            <p className="mt-3 leading-relaxed">{service.intro}</p>
            <p className="mt-3 leading-relaxed">Our {district.name} service hub responds to most {service.short.toLowerCase()} requests within hours. Whether you live in central {district.name}{district.cities.length ? `, ${district.cities.slice(0, 3).map(c => c.name).join(", ")}` : ""} or the outskirts, our technicians come fully equipped to fix the issue in a single visit. We also serve nearby {district.nearby.join(", ")} from this hub.</p>

            <h2 className="text-2xl md:text-3xl font-bold mt-8">Why {district.name} customers choose us</h2>
            <ul className="mt-4 grid sm:grid-cols-2 gap-3">
              {service.benefits.map((b, i) => (
                <li key={i} className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" /><span>{b}</span></li>
              ))}
            </ul>

            <h2 className="text-2xl md:text-3xl font-bold mt-8">{service.short} highlights</h2>
            {service.details.slice(0, 3).map((p, i) => (
              <p key={i} className="mt-4 leading-relaxed text-foreground/85">{p}</p>
            ))}

            <h2 className="text-2xl md:text-3xl font-bold mt-8">Brands we service in {district.name}</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {service.brands.map((b) => (
                <span key={b} className="px-3 py-1.5 rounded-lg bg-secondary border text-sm font-semibold">{b}</span>
              ))}
            </div>

            {district.cities.length > 0 && (
              <>
                <h2 className="text-2xl md:text-3xl font-bold mt-8">Areas in {district.name} we cover</h2>
                <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {district.cities.map((c) => (
                    <Link key={c.slug} to={`/districts/${district.slug}/${c.slug}`}
                      className="px-3 py-2 rounded-lg border bg-card hover:border-primary hover:text-primary text-sm font-semibold inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" /> {c.name}
                    </Link>
                  ))}
                </div>
              </>
            )}

            <div className="mt-6 rounded-2xl overflow-hidden border">
              <iframe
                title={`${service.name} ${district.name} map`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(service.name + " " + district.name + ", Tamil Nadu")}&output=embed`}
                width="100%" height="280" loading="lazy" className="w-full"
              />
            </div>
          </article>
          <aside id="book" className="lg:sticky lg:top-24">
            <BookingForm defaultService={service.name} defaultCity={district.name} />
          </aside>
        </div>
      </section>

      <Testimonials />
      <FAQ items={faqs} />
    </>
  );
}
