import { Phone, MapPin, Clock } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/212601666665?text=Bonjour%20Baderino%20Car%20!%20Je%20souhaite%20r%C3%A9server%20un%20v%C3%A9hicule.";

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const ContactSection = () => {
  return (
    <section id="contact" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-10 text-center sm:mb-14">
          <p className="section-label mb-3">Contact</p>
          <h2 className="font-heading mb-4 text-3xl text-foreground sm:text-4xl">
            Une question avant de réserver ?
          </h2>
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Contact direct, réponse rapide et prise en charge simple. Le client peut réserver via le formulaire ou lancer la discussion immédiatement sur WhatsApp.
          </p>
        </div>

        <div className="mb-10 grid gap-4 sm:mb-14 sm:grid-cols-3 sm:gap-6">
          <div className="premium-panel p-5 text-center">
            <Phone className="mx-auto mb-3 h-5 w-5 text-accent" />
            <p className="text-sm font-medium text-foreground">+212 601-666665</p>
            <p className="mt-1 text-xs text-muted-foreground">WhatsApp & Appels</p>
          </div>
          <div className="premium-panel p-5 text-center">
            <MapPin className="mx-auto mb-3 h-5 w-5 text-accent" />
            <p className="text-sm font-medium text-foreground">Casablanca</p>
            <p className="mt-1 text-xs text-muted-foreground">Disponible aussi sur d'autres villes</p>
          </div>
          <div className="premium-panel p-5 text-center">
            <Clock className="mx-auto mb-3 h-5 w-5 text-accent" />
            <p className="text-sm font-medium text-foreground">7j / 7</p>
            <p className="mt-1 text-xs text-muted-foreground">08h00 – 22h00</p>
          </div>
        </div>

        <div className="text-center">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full sm:w-auto">
            <WhatsAppIcon />
            Discuter sur WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
