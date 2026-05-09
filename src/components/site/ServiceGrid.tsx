import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";

export function ServiceGrid({ title = "Our Home Appliance Services", subtitle, districtSlug }: { title?: string; subtitle?: string; districtSlug?: string }) {
  return (
    <section className="py-16">
      <div className="container-tight">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block px-3 py-1 rounded-full bg-accent/15 text-accent text-xs font-semibold tracking-wide uppercase">What we repair</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3">{title}</h2>
          {subtitle && <p className="text-muted-foreground mt-2">{subtitle}</p>}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.slug}
              to={districtSlug ? `/services/${s.slug}/${districtSlug}` : `/services/${s.slug}`}
              className="group relative overflow-hidden rounded-2xl bg-card border shadow-soft hover:shadow-elev transition"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img src={s.image} alt={s.name + " technician"} loading="lazy" width={1024} height={768}
                     className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-lg">{s.name}</h3>
                <p className="text-sm text-muted-foreground mt-1.5 line-clamp-2">{s.tagline}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-primary font-semibold text-sm group-hover:gap-2 transition-all">
                  Learn more <ArrowRight className="w-4 h-4" />
                </span>
              </div>
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-success text-success-foreground text-[10px] font-bold uppercase tracking-wide">Same Day</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
