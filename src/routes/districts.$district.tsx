import { Link, useParams } from "react-router-dom";
import { CheckCircle2, MapPin, Phone, Wrench, Clock } from "lucide-react";
import { getDistrict, PHONE, PHONE_DISPLAY } from "@/data/locations";
import { services } from "@/data/services";
import { BookingForm } from "@/components/site/BookingForm";
import { FAQ } from "@/components/site/FAQ";
import { Testimonials } from "@/components/site/Testimonials";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { SchemaJsonLd, localBusinessSchema, faqSchema } from "@/components/site/Schema";

export default function DistrictPage() {
  const { district: districtSlug } = useParams();
  const district = getDistrict(districtSlug || "");

  if (!district) {
    return <div className="container-tight py-20 text-center">District not found.</div>;
  }

  const faqs = [
    { q: `Do you offer same-day appliance service in ${district.name}?`, a: `Yes, for bookings made before 2 PM we attempt same-day visits across ${district.name} and nearby areas including ${district.nearby.join(", ")}.` },
    { q: `What is the cost of AC service in ${district.name}?`, a: `Standard AC service in ${district.name} starts at ₹449. Repairs and gas refill are quoted only after free diagnosis at your home.` },
    { q: `Which areas of ${district.name} do you cover?`, a: `We cover all major areas and neighbourhoods of ${district.name}${district.cities.length ? ` including ${district.cities.map((c) => c.name).join(", ")}` : ""} as well as nearby districts.` },
    { q: `Do you provide warranty on repairs in ${district.name}?`, a: `Yes — every repair in ${district.name} carries a written 30 to 90 day service warranty plus the manufacturer warranty on replaced parts.` },
  ];

  return (
    <>
      <SchemaJsonLd json={[localBusinessSchema({ areaServed: `${district.name}, Tamil Nadu` }), faqSchema(faqs)]} />
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-95" />
        <div className="container-tight relative py-12 md:py-16 text-primary-foreground">
          <Breadcrumbs items={[{ label: "Service Areas", to: "/districts" }, { label: district.name }]} />
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-bold"><MapPin className="w-3.5 h-3.5" /> {district.region}</span>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl mt-3">Home Appliance Service in {district.name}</h1>
          <p className="mt-3 max-w-2xl text-primary-foreground/90">Same-day AC, refrigerator, washing machine, LED TV, water purifier and chimney repair in {district.name} and nearby {district.nearby.join(", ")}. Verified technicians, transparent pricing and written warranty.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#book" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl gradient-accent text-accent-foreground font-bold shadow-accent"><Wrench className="w-4 h-4" /> Book Service</a>
            <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-primary font-bold"><Phone className="w-4 h-4" /> {PHONE_DISPLAY}</a>
          </div>
          <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success text-success-foreground text-sm font-semibold"><Clock className="w-4 h-4" /> Same-day service available in {district.name}</div>
        </div>
      </section>

      <section className="py-14">
        <div className="container-tight grid lg:grid-cols-[1fr_400px] gap-10 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Appliance services we offer in {district.name}</h2>
            <p className="text-muted-foreground mt-2">Tap any service for full details, pricing and instant booking in {district.name}.</p>
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              {services.map((s) => (
                <Link key={s.slug} to={`/services/${s.slug}/${district.slug}`}
                  className="group p-4 rounded-xl border bg-card hover:border-primary hover:shadow-soft transition flex gap-3">
                  <img src={s.image} alt={s.name} width={120} height={90} loading="lazy" className="w-20 h-20 rounded-lg object-cover" />
                  <div>
                    <div className="font-semibold">{s.short} in {district.name}</div>
                    <div className="text-xs text-muted-foreground line-clamp-2 mt-1">{s.tagline}</div>
                    <span className="text-xs text-primary font-semibold mt-1.5 inline-block">View details →</span>
                  </div>
                </Link>
              ))}
            </div>

            <h2 className="text-2xl md:text-3xl font-bold mt-10">Why {district.name} chooses us</h2>
            <ul className="mt-4 grid sm:grid-cols-2 gap-3">
              {[
                `Local technicians based in ${district.name}`,
                "Same-day visit for most bookings",
                "Genuine OEM spares with bill",
                "Transparent pricing — no hidden charges",
                "30 to 90 day written service warranty",
                `Service to all areas of ${district.name} and nearby ${district.nearby.join(", ")}`,
              ].map((b, i) => (
                <li key={i} className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" /><span>{b}</span></li>
              ))}
            </ul>

            {district.cities.length > 0 && (
              <>
                <h2 className="text-2xl md:text-3xl font-bold mt-10">Cities & areas covered in {district.name}</h2>
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {district.cities.map((c) => (
                    <Link key={c.slug} to={`/districts/${district.slug}/${c.slug}`}
                      className="px-3 py-2 rounded-lg border bg-card hover:border-primary hover:text-primary text-sm font-semibold inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" /> {c.name}
                    </Link>
                  ))}
                </div>
              </>
            )}

            <h2 className="text-2xl md:text-3xl font-bold mt-10">Service available across {district.name}</h2>
            <p className="text-muted-foreground mt-2">Our {district.name} appliance service team operates 7 days a week from 8 AM to 9 PM, with extended hours during peak summer for AC repairs. We cover residential apartments, independent houses, gated communities and small commercial spaces. From Chennai-style high-rise condos to traditional homes in interior {district.name}, our technicians come fully equipped with brand-specific spares to maximise the chance of a single-visit fix. Nearby districts {district.nearby.join(", ")} are also served from our {district.name} hub.</p>

            <div className="mt-6 rounded-2xl overflow-hidden border">
              <iframe
                title={`Map of ${district.name}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(district.name + ", Tamil Nadu")}&output=embed`}
                width="100%"
                height="320"
                loading="lazy"
                className="w-full"
              />
            </div>
          </div>

          <aside id="book" className="lg:sticky lg:top-24">
            <BookingForm defaultCity={district.name} />
          </aside>
        </div>
      </section>

      <Testimonials />
      <FAQ items={faqs} />
    </>
  );
}
