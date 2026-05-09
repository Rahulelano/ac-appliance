import { Award, Users, ShieldCheck, Wrench } from "lucide-react";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { BookingForm } from "@/components/site/BookingForm";

export default function AboutPage() {
  return (
    <>
      <section className="container-tight py-12">
        <Breadcrumbs items={[{ label: "About" }]} />
        <h1 className="text-3xl md:text-5xl font-bold">About TN Appliance Care</h1>
        <p className="text-muted-foreground mt-3 max-w-3xl">We are a Tamil Nadu-based home appliance service company on a mission to make appliance repair fast, fair and reliable for every household — from busy Chennai apartments to homes deep in interior districts.</p>
        <div className="mt-10 grid md:grid-cols-4 gap-4">
          {[
            { icon: Users, n: "25,000+", l: "Homes served" },
            { icon: Wrench, n: "150+", l: "Trained technicians" },
            { icon: Award, n: "4.9★", l: "Avg rating" },
            { icon: ShieldCheck, n: "90 days", l: "Service warranty" },
          ].map((s, i) => (
            <div key={i} className="bg-card border rounded-2xl p-5 shadow-soft">
              <s.icon className="w-7 h-7 text-accent" />
              <div className="text-3xl font-bold mt-2">{s.n}</div>
              <div className="text-sm text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
        <div className="mt-12 grid lg:grid-cols-[1fr_400px] gap-10 items-start">
          <div className="space-y-4 text-foreground/85 leading-relaxed">
            <p>Founded by experienced appliance engineers, TN Appliance Care was built around one simple promise — when an appliance breaks, getting it fixed shouldn't be stressful. No middlemen, no inflated quotes, no hidden charges. Just a verified technician at your door, the right spare in their hand, and a written warranty when they leave.</p>
            <p>Today we operate across all 38 districts of Tamil Nadu, repairing every major brand of AC, refrigerator, washing machine, LED TV, water purifier and kitchen chimney. Our technicians go through strict factory-style training, ID verification and background checks before they touch a single appliance in a customer's home.</p>
            <p>We invest in original spare parts, modern diagnostic tools and continuous training so that we can fix more appliances on the very first visit — saving you time, money and the hassle of repeat visits. Most importantly, every job is followed up with a quality call to make sure you are 100% satisfied.</p>
          </div>
          <BookingForm />
        </div>
      </section>
    </>
  );
}
