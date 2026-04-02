import { Users, Fuel, Settings, Star, ArrowRight } from "lucide-react";
import economyImg from "@/assets/economy-car.jpg";
import comfortImg from "@/assets/comfort-car.jpg";
import premiumImg from "@/assets/premium-car.jpg";
import cityImg from "@/assets/city-car.jpg";
import suvImg from "@/assets/suv-car.jpg";
import luxuryImg from "@/assets/luxury-car.jpg";

const WHATSAPP_BASE = "https://wa.me/212601666665?text=";

const cars = [
  {
    name: "Kia Picanto",
    category: "Citadine",
    price: "220 DH",
    perDay: "/ jour",
    image: cityImg,
    seats: 4,
    fuel: "Essence",
    transmission: "Manuelle",
    badge: "Ville & budget",
  },
  {
    name: "Dacia Sandero",
    category: "Économique",
    price: "260 DH",
    perDay: "/ jour",
    image: economyImg,
    seats: 5,
    fuel: "Diesel",
    transmission: "Manuelle",
    badge: "Meilleur rapport qualité/prix",
  },
  {
    name: "Renault Clio 5",
    category: "Confort",
    price: "320 DH",
    perDay: "/ jour",
    image: comfortImg,
    seats: 5,
    fuel: "Essence",
    transmission: "Automatique",
    badge: "Très demandée",
  },
  {
    name: "Peugeot 208",
    category: "Urbain Premium",
    price: "360 DH",
    perDay: "/ jour",
    image: premiumImg,
    seats: 5,
    fuel: "Essence",
    transmission: "Automatique",
    badge: "Design moderne",
  },
  {
    name: "Hyundai Tucson",
    category: "SUV",
    price: "580 DH",
    perDay: "/ jour",
    image: suvImg,
    seats: 5,
    fuel: "Diesel",
    transmission: "Automatique",
    badge: "Espace & confort",
  },
  {
    name: "Mercedes Classe C",
    category: "Business",
    price: "950 DH",
    perDay: "/ jour",
    image: luxuryImg,
    seats: 5,
    fuel: "Diesel",
    transmission: "Automatique",
    badge: "Expérience premium",
  },
];

const FleetSection = () => {
  return (
    <section id="fleet" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="container mx-auto">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-16">
          <p className="section-label mb-3">Notre sélection</p>
          <h2 className="font-heading mb-4 text-3xl text-foreground sm:text-4xl">
            Une flotte pensée pour être plus premium
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Des modèles adaptés à la ville, aux déplacements business et aux longues routes — avec un look plus moderne et une présentation plus haut de gamme.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-5 sm:gap-7 md:grid-cols-2 xl:grid-cols-3">
          {cars.map((car) => {
            const message = `Bonjour Baderino Car ! Je souhaite réserver la ${car.name} (${car.category}).`;

            return (
              <div
                key={car.name}
                className="group relative overflow-hidden rounded-[1.5rem] border border-border/60 bg-card/95 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 sm:rounded-[1.75rem] sm:hover:-translate-y-1.5"
                style={{ boxShadow: "var(--premium-shadow)" }}
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-accent/10 to-transparent sm:h-24" />

                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={car.image}
                    alt={car.name}
                    loading="lazy"
                    width={800}
                    height={600}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div className="p-4 sm:p-6">
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <span className="section-label text-[10px]">{car.category}</span>
                      <h3 className="mt-1 font-heading text-xl text-foreground sm:text-2xl">{car.name}</h3>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent/10 px-2.5 py-1 text-[10px] font-medium text-accent sm:px-3 sm:text-[11px]">
                      <Star className="h-3 w-3 fill-current" />
                      {car.badge}
                    </span>
                  </div>

                  <div className="mb-5 grid grid-cols-2 gap-3 text-xs text-muted-foreground sm:mb-6 sm:grid-cols-3">
                    <div className="rounded-2xl border border-border/70 bg-background px-3 py-3 text-center">
                      <Users className="mx-auto mb-1 h-4 w-4 text-accent" />
                      {car.seats} places
                    </div>
                    <div className="rounded-2xl border border-border/70 bg-background px-3 py-3 text-center">
                      <Fuel className="mx-auto mb-1 h-4 w-4 text-accent" />
                      {car.fuel}
                    </div>
                    <div className="col-span-2 rounded-2xl border border-border/70 bg-background px-3 py-3 text-center sm:col-span-1">
                      <Settings className="mx-auto mb-1 h-4 w-4 text-accent" />
                      {car.transmission}
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <span className="text-2xl font-semibold text-foreground sm:text-3xl">{car.price}</span>
                      <span className="ml-1 text-xs text-muted-foreground">{car.perDay}</span>
                    </div>

                    <div className="flex flex-col gap-2 sm:flex-row">
                      <a href="#reservation" className="inline-flex items-center justify-center rounded-xl border border-border px-4 py-2.5 text-xs font-medium text-foreground transition hover:bg-muted">
                        Formulaire
                      </a>
                      <a
                        href={`${WHATSAPP_BASE}${encodeURIComponent(message)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary px-4 py-2.5 text-xs"
                      >
                        Réserver
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FleetSection;
