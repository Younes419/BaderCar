import { Shield, Clock, HeartHandshake, MapPin } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Tarifs transparents",
    desc: "Le client voit une offre claire, avec une image plus sérieuse et plus premium.",
  },
  {
    icon: Clock,
    title: "Réservation rapide",
    desc: "Le formulaire prépare automatiquement le message WhatsApp avec toutes les infos utiles.",
  },
  {
    icon: HeartHandshake,
    title: "Relation client soignée",
    desc: "Une présentation plus élégante pour inspirer confiance dès la première visite.",
  },
  {
    icon: MapPin,
    title: "Casablanca & au-delà",
    desc: "Remise flexible selon la ville, l'aéroport ou le point de rencontre convenu.",
  },
];

const WhyUsSection = () => {
  return (
    <section id="why" className="bg-muted/40 px-4 py-16 sm:px-6 sm:py-24">
      <div className="container mx-auto">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-16">
          <p className="section-label mb-3">Pourquoi Baderino Car</p>
          <h2 className="font-heading mb-4 text-3xl text-foreground sm:text-4xl">
            Une image plus forte, une réservation plus simple
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Cette version met davantage en avant la qualité du service, la clarté de l'offre et la facilité de prise de contact.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="premium-panel p-5 text-left sm:p-6">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent sm:h-12 sm:w-12">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="font-heading mb-2 text-lg text-foreground sm:text-xl">{f.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
