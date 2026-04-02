import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";

const WHATSAPP_URL = "https://wa.me/212601666665?text=Bonjour%20Baderino%20Car%20!%20Je%20souhaite%20r%C3%A9server%20un%20v%C3%A9hicule.";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto flex items-center justify-between px-4 py-4 sm:px-6 sm:py-5">
        <a href="#" className="font-heading text-xl sm:text-2xl text-foreground">
          Baderino <span className="text-accent">Car</span>
        </a>

        <div className="hidden md:flex items-center gap-10">
          <a href="#fleet" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Notre Flotte</a>
          <a href="#why" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Pourquoi Nous</a>
          <a href="#reservation" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Réservation</a>
          <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <Phone className="w-4 h-4" />
            WhatsApp
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border/70 bg-background text-foreground"
          aria-label="Menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border/50 bg-background/95 px-4 pb-4 pt-3 backdrop-blur-xl">
          <div className="premium-panel p-3">
            <div className="space-y-1">
              <a href="#fleet" onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-sm text-foreground hover:bg-muted">Notre Flotte</a>
              <a href="#why" onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-sm text-foreground hover:bg-muted">Pourquoi Nous</a>
              <a href="#reservation" onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-sm text-foreground hover:bg-muted">Réservation</a>
              <a href="#contact" onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-sm text-foreground hover:bg-muted">Contact</a>
            </div>

            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-3 w-full">
              <Phone className="w-4 h-4" />
              Réserver sur WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
