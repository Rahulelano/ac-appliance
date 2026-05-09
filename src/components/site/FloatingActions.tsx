import { Phone, MessageCircle } from "lucide-react";
import { PHONE, WHATSAPP } from "@/data/locations";

export function FloatingActions() {
  return (
    <>
      <a
        href={`https://wa.me/${WHATSAPP}?text=Hi%2C%20I%20need%20appliance%20service.`}
        target="_blank" rel="noopener"
        aria-label="WhatsApp"
        className="fixed z-50 bottom-5 right-5 grid place-items-center w-14 h-14 rounded-full bg-success text-success-foreground shadow-elev pulse-ring hover:scale-110 transition">
        <MessageCircle className="w-7 h-7" />
      </a>
      <a
        href={`tel:${PHONE}`}
        aria-label="Call now"
        className="md:hidden fixed z-50 bottom-5 left-5 grid place-items-center w-14 h-14 rounded-full gradient-accent text-accent-foreground shadow-accent pulse-ring">
        <Phone className="w-6 h-6" />
      </a>
    </>
  );
}
