import { Link, useParams } from "react-router-dom";
import { getDistrict, getCity, PHONE, PHONE_DISPLAY } from "@/data/locations";
import { services } from "@/data/services";
import { BookingForm } from "@/components/site/BookingForm";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { SchemaJsonLd, localBusinessSchema, faqSchema } from "@/components/site/Schema";
import { Testimonials } from "@/components/site/Testimonials";
import { FAQ } from "@/components/site/FAQ";
import { CheckCircle2, MapPin, Phone, Wrench } from "lucide-react";

export default function CityPage() {
  const { district: districtSlug, city: citySlug } = useParams();
  const district = getDistrict(districtSlug || "");
  const city = district ? getCity(district, citySlug || "") : null;

  if (!district || !city) {
    return <div className="container-tight py-20 text-center">City not found.</div>;
  }

  const faqs = [
    { q: `Do you provide service in ${city.name}?`, a: `Yes, we offer same-day appliance service in ${city.name} and surrounding areas including ${city.landmarks.join(", ")}.` },
    { q: `How fast can a technician reach ${city.name}?`, a: `Most ${city.name} bookings get a technician within 2-4 hours during business hours.` },
    { q: `Which appliances do you fix in ${city.name}?`, a: `AC, refrigerator, washing machine, LED TV, water purifier and kitchen chimney for every major brand.` },
  ];

  return (
    <>
      <SchemaJsonLd json={[localBusinessSchema({ areaServed: `${city.name}, ${district.name}` }), faqSchema(faqs)]} />
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-95" />
        <div className="container-tight relative py-12 md:py-14 text-primary-foreground">
          <Breadcrumbs items={[
            { label: "Service Areas", to: "/districts" },
            { label: district.name, to: `/districts/${district.slug}` },
            { label: city.name },
          ]} />
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-bold"><MapPin className="w-3.5 h-3.5" /> {city.name}, {district.name}</span>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl mt-3">Appliance Service in {city.name}, {district.name}</h1>
          <p className="mt-3 max-w-2xl text-primary-foreground/90">Hyper-local home appliance repair in {city.name}. Our technicians know the area well — from {city.landmarks.join(" to ")}. Same-day visits, genuine spares, written warranty.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#book" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl gradient-accent text-accent-foreground font-bold shadow-accent"><Wrench className="w-4 h-4" /> Book Service</a>
            <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-primary font-bold"><Phone className="w-4 h-4" /> {PHONE_DISPLAY}</a>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container-tight grid lg:grid-cols-[1fr_400px] gap-10 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Services in {city.name}</h2>
            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              {services.map((s) => (
                <Link key={s.slug} to={`/services/${s.slug}/${district.slug}`}
                  className="p-4 rounded-xl border bg-card hover:border-primary hover:shadow-soft transition flex gap-3">
                  <img src={s.image} alt={s.name} width={120} height={90} loading="lazy" className="w-20 h-20 rounded-lg object-cover" />
                  <div>
                    <div className="font-semibold">{s.short}</div>
                    <div className="text-xs text-muted-foreground line-clamp-2 mt-1">{s.tagline}</div>
                  </div>
                </Link>
              ))}
            </div>

            <h2 className="text-2xl md:text-3xl font-bold mt-8">Why {city.name} loves us</h2>
            <ul className="mt-4 grid sm:grid-cols-2 gap-3">
              {[
                `Local technicians familiar with ${city.name}`,
                `Service near ${city.landmarks[0]} & ${city.landmarks[1] ?? city.landmarks[0]}`,
                "Same-day visits, evening slots available",
                "Genuine OEM spares with bill",
                "Transparent fixed pricing",
                "Written 30-90 day warranty",
              ].map((b, i) => (
                <li key={i} className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" /><span>{b}</span></li>
              ))}
            </ul>

            <div className="mt-6 rounded-2xl overflow-hidden border">
              <iframe
                title={`${city.name} map`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(city.name + ", " + district.name + ", Tamil Nadu")}&output=embed`}
                width="100%" height="280" loading="lazy" className="w-full"
              />
            </div>
          </div>
          <aside id="book" className="lg:sticky lg:top-24">
            <BookingForm defaultCity={`${city.name}, ${district.name}`} />
          </aside>
        </div>
      </section>

      <Testimonials />
      <FAQ items={faqs} />
    </>
  );
}
