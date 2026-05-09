import { Link, NavLink } from "react-router-dom";
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import { PHONE, PHONE_DISPLAY, BUSINESS_NAME } from "@/data/locations";
import { services } from "@/data/services";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/85 border-b">
      <div className="container-tight flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg md:text-xl">
          <span className="grid place-items-center w-9 h-9 rounded-lg gradient-primary text-primary-foreground shadow-soft">TN</span>
          <span><span className="text-primary">{BUSINESS_NAME.split(" ")[0]} {BUSINESS_NAME.split(" ")[1]}</span> <span className="text-accent">{BUSINESS_NAME.split(" ")[2]}</span></span>
        </Link>
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
          <NavLink to="/" className={({ isActive }) => `hover:text-primary transition ${isActive ? "text-primary" : ""}`} end>Home</NavLink>
          <div className="relative group">
            <button className="hover:text-primary transition">Services ▾</button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 hidden group-hover:block">
              <div className="bg-card border rounded-xl shadow-elev p-2 w-64">
                {services.map((s) => (
                  <Link key={s.slug} to={`/services/${s.slug}`}
                    className="block px-3 py-2 rounded-lg hover:bg-secondary text-sm">{s.name}</Link>
                ))}
              </div>
            </div>
          </div>
          <NavLink to="/districts" className={({ isActive }) => `hover:text-primary transition ${isActive ? "text-primary" : ""}`}>Service Areas</NavLink>
          <NavLink to="/about" className={({ isActive }) => `hover:text-primary transition ${isActive ? "text-primary" : ""}`}>About</NavLink>
          <NavLink to="/contact" className={({ isActive }) => `hover:text-primary transition ${isActive ? "text-primary" : ""}`}>Contact</NavLink>
        </nav>
        <div className="flex items-center gap-2">
          <a href={`tel:${PHONE}`} className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg gradient-accent text-accent-foreground font-semibold shadow-accent hover:scale-[1.02] transition">
            <Phone className="w-4 h-4" /> {PHONE_DISPLAY}
          </a>
          <button aria-label="Menu" onClick={() => setOpen(!open)} className="lg:hidden p-2 rounded-lg border">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden border-t bg-background">
          <div className="container-tight py-4 flex flex-col gap-1 text-sm font-medium">
            <Link to="/" onClick={() => setOpen(false)} className="px-2 py-2 rounded hover:bg-secondary">Home</Link>
            <details className="group">
              <summary className="px-2 py-2 rounded hover:bg-secondary cursor-pointer list-none">Services ▾</summary>
              <div className="ml-3 mt-1 flex flex-col">
                {services.map((s) => (
                  <Link key={s.slug} to={`/services/${s.slug}`} onClick={() => setOpen(false)} className="px-2 py-1.5 text-muted-foreground hover:text-primary">{s.name}</Link>
                ))}
              </div>
            </details>
            <Link to="/districts" onClick={() => setOpen(false)} className="px-2 py-2 rounded hover:bg-secondary">Service Areas</Link>
            <Link to="/about" onClick={() => setOpen(false)} className="px-2 py-2 rounded hover:bg-secondary">About</Link>
            <Link to="/contact" onClick={() => setOpen(false)} className="px-2 py-2 rounded hover:bg-secondary">Contact</Link>
            <a href={`tel:${PHONE}`} className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg gradient-accent text-accent-foreground font-semibold">
              <Phone className="w-4 h-4" /> Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
