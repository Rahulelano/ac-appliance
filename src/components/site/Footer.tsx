import { Link } from "react-router-dom";
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import { PHONE, PHONE_DISPLAY, WHATSAPP, BUSINESS_NAME, districts } from "@/data/locations";
import { services } from "@/data/services";

export function Footer() {
  return (
    <footer className="mt-20 bg-primary text-primary-foreground">
      <div className="container-tight py-14 grid gap-10 md:grid-cols-4">
        <div>
          <div className="font-display font-bold text-2xl mb-3">{BUSINESS_NAME}</div>
          <p className="text-sm text-primary-foreground/80 mb-4">
            Trusted home appliance repair across Tamil Nadu. Same-day service for AC, Refrigerator, Washing Machine, LED TV, Water Purifier & Chimney.
          </p>
          <div className="space-y-2 text-sm">
            <a href={`tel:${PHONE}`} className="flex items-center gap-2 hover:text-accent"><Phone className="w-4 h-4" /> {PHONE_DISPLAY}</a>
            <a href={`https://wa.me/${WHATSAPP}`} className="flex items-center gap-2 hover:text-accent"><MessageCircle className="w-4 h-4" /> WhatsApp Us</a>
            <a href="mailto:hello@tnappliancecare.in" className="flex items-center gap-2 hover:text-accent"><Mail className="w-4 h-4" /> hello@tnappliancecare.in</a>
            <p className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Serving all 38 districts of Tamil Nadu</p>
          </div>
        </div>
        <div>
          <h3 className="font-display font-semibold mb-3 text-accent">Our Services</h3>
          <ul className="space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className="hover:text-accent">{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display font-semibold mb-3 text-accent">Service Districts</h3>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-sm">
            {districts.slice(0, 16).map((d) => (
              <li key={d.slug}>
                <Link to={`/districts/${d.slug}`} className="hover:text-accent">{d.name}</Link>
              </li>
            ))}
            <li className="col-span-2">
              <Link to="/districts" className="text-accent font-semibold">View all districts →</Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-display font-semibold mb-3 text-accent">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-accent">Home</Link></li>
            <li><Link to="/about" className="hover:text-accent">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-accent">Contact</Link></li>
            <li><Link to="/districts" className="hover:text-accent">All Service Areas</Link></li>
          </ul>
          <a href={`https://wa.me/${WHATSAPP}?text=Hi%2C%20I%20need%20appliance%20service.`}
             className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-success text-success-foreground font-semibold hover:opacity-95">
            <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
          </a>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="container-tight py-5 text-xs text-primary-foreground/70 flex flex-col md:flex-row gap-2 justify-between">
          <p>© {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.</p>
          <p>Independent multi-brand appliance service provider — not affiliated with any manufacturer.</p>
        </div>
      </div>
    </footer>
  );
}
