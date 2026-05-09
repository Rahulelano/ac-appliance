import { Star } from "lucide-react";

const reviews = [
  { name: "Priya R.", city: "Anna Nagar, Chennai", text: "Booked AC service in the morning, technician arrived by 2 PM. Cooling is amazing now and the bill was exactly what they quoted. Highly recommend.", rating: 5 },
  { name: "Karthik S.", city: "Gandhipuram, Coimbatore", text: "Refrigerator suddenly stopped cooling. Same-day visit, replaced thermostat, fridge running perfectly since 4 months. Very professional team.", rating: 5 },
  { name: "Lakshmi V.", city: "KK Nagar, Madurai", text: "Front-load washing machine bearing changed at home itself. No mess, no hidden charges, written warranty. Best decision.", rating: 5 },
  { name: "Mohammed A.", city: "Trichy", text: "Smart TV had vertical lines, the technician fixed the T-Con board the same day. Saved me from buying a new TV.", rating: 5 },
  { name: "Divya P.", city: "Velachery, Chennai", text: "Kent RO service done with original filters and bill. Water tastes much better now. Will renew AMC with them.", rating: 5 },
  { name: "Suresh K.", city: "Salem", text: "Chimney was leaking oil and motor was very noisy. Deep service done in 90 minutes — looks and works like new.", rating: 5 },
];

export function Testimonials() {
  return (
    <section className="py-16 bg-secondary/40">
      <div className="container-tight">
        <div className="flex items-center gap-2 justify-center text-accent">
          {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
        </div>
        <h2 className="text-center text-3xl md:text-4xl font-bold mt-2">Loved by 25,000+ Tamil Nadu families</h2>
        <p className="text-center text-muted-foreground mt-2">Average 4.9★ rating from verified Google reviews</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <article key={i} className="bg-card border rounded-2xl p-5 shadow-soft hover:shadow-elev transition">
              <div className="flex items-center gap-1 text-accent mb-2">
                {Array.from({ length: r.rating }).map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-sm leading-relaxed">"{r.text}"</p>
              <div className="mt-4 pt-4 border-t flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-primary text-primary-foreground grid place-items-center font-bold">{r.name[0]}</div>
                <div>
                  <div className="font-semibold text-sm">{r.name}</div>
                  <div className="text-xs text-muted-foreground">{r.city}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
