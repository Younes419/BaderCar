import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero-car.jpg";

const WHATSAPP_URL = "https://wa.me/212601666665?text=Bonjour%20Baderino%20Car%20!%20Je%20souhaite%20r%C3%A9server%20un%20v%C3%A9hicule.";

const highlights = [
  "Réponse rapide sur WhatsApp",
  "Tarifs clairs et sans surprise",
  "Remise du véhicule flexible",
];

const stats = [
  {
    icon: Sparkles,
    value: "+6",
    text: "Modèles sélectionnés pour tous les styles de voyage",
  },
  {
    icon: ShieldCheck,
    value: "100%",
    text: "Réservation simple via formulaire et WhatsApp",
  },
  {
    icon: ArrowRight,
    value: "7j/7",
    text: "Assistance et prise en charge sur demande",
  },
];

const HeroSection = () => {
  return (
    <section className="relative flex min-h-[92svh] items-center overflow-hidden sm:min-h-[100svh]">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Voiture premium sur une route côtière"
          width={1920}
          height={1080}
          className="h-full w-full object-cover scale-[1.02]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,14,18,0.88)_0%,rgba(10,14,18,0.66)_44%,rgba(10,14,18,0.32)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(220,174,96,0.24),transparent_28%)]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 pb-14 pt-24 sm:px-6 sm:pb-20 sm:pt-32">
        <div className="max-w-3xl">
          <p className="section-label mb-4 text-accent sm:mb-5">
            Location de voitures à Casablanca et partout au Maroc
          </p>

          <h1 className="font-heading mb-5 max-w-2xl text-3xl leading-[1.05] text-primary-foreground sm:mb-6 sm:text-5xl lg:text-[4.25rem]">
            Une expérience de location plus élégante, plus simple, plus fiable.
          </h1>

          <p className="mb-7 max-w-xl text-sm font-light leading-relaxed text-primary-foreground/85 sm:mb-8 sm:text-lg">
            Chez Baderino Car, vous réservez rapidement, vous roulez sereinement, et vous profitez d'un service premium pensé pour les clients qui veulent gagner du temps.
          </p>

          <div className="mb-7 flex flex-col gap-3 sm:mb-8 sm:flex-row">
            <a href="#reservation" className="btn-accent w-full px-6 py-3.5 text-base sm:w-auto sm:px-7">
              Réserver maintenant
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#fleet" className="btn-outline-light w-full px-6 py-3.5 text-base sm:w-auto sm:px-7">
              Voir la flotte
            </a>
          </div>

          <div className="mb-8 flex flex-col gap-2.5 sm:mb-10 sm:flex-row sm:flex-wrap sm:gap-3">
            {highlights.map((item) => (
              <div
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-primary-foreground/90 backdrop-blur-sm"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="grid max-w-2xl gap-3 sm:gap-4 md:grid-cols-3">
            {stats.map((item) => (
              <div key={item.text} className="premium-glass-card p-4 text-left text-primary-foreground sm:p-5">
                <item.icon className="mb-3 h-5 w-5 text-accent" />
                <p className="mb-1 text-xl font-semibold sm:text-2xl">{item.value}</p>
                <p className="text-sm leading-relaxed text-primary-foreground/75">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 text-sm text-primary-foreground/75 sm:mt-6">
            Ou réservez directement sur{" "}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">
              WhatsApp
            </a>.
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full" preserveAspectRatio="none">
          <path d="M0 60V30C360 0 720 0 1080 30C1260 45 1380 52 1440 55V60H0Z" fill="hsl(45 30% 98%)" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
