import { Link } from "react-router-dom";
import { districts } from "@/data/locations";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { MapPin } from "lucide-react";

export default function DistrictsListPage() {
  const grouped = districts.reduce<Record<string, typeof districts>>((acc, d) => {
    (acc[d.region] ||= []).push(d);
    return acc;
  }, {});
  return (
    <section className="py-12">
      <div className="container-tight">
        <Breadcrumbs items={[{ label: "Service Areas" }]} />
        <h1 className="text-3xl md:text-5xl font-bold">Appliance Service Across Tamil Nadu</h1>
        <p className="text-muted-foreground mt-3 max-w-2xl">We serve all 38 districts of Tamil Nadu with same-day visits, certified technicians and written warranty. Tap your district to see local services and booking.</p>
        <div className="mt-10 space-y-10">
          {Object.entries(grouped).map(([region, list]) => (
            <div key={region}>
              <h2 className="text-xl font-bold text-primary">{region}</h2>
              <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {list.map((d) => (
                  <Link key={d.slug} to={`/districts/${d.slug}`}
                    className="group p-4 rounded-xl border bg-card hover:border-primary hover:shadow-soft transition">
                    <div className="font-semibold inline-flex items-center gap-1.5"><MapPin className="w-4 h-4 text-accent" /> {d.name}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{d.cities.length > 0 ? `${d.cities.length} cities served` : "All major areas"}</div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
