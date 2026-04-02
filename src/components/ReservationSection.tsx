import { useMemo, useState } from "react";
import { CalendarDays, CarFront, MapPin, MessageCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const WHATSAPP_NUMBER = "212601666665";

const carOptions = [
  "Kia Picanto",
  "Dacia Sandero",
  "Renault Clio 5",
  "Peugeot 208",
  "Hyundai Tucson",
  "Mercedes Classe C",
];

const ReservationSection = () => {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    car: "",
    pickupCity: "",
    startDate: "",
    endDate: "",
    note: "",
  });

  const whatsappUrl = useMemo(() => {
    const lines = [
      "Bonjour Baderino Car, je souhaite faire une réservation :",
      `Nom : ${form.fullName || "-"}`,
      `Téléphone : ${form.phone || "-"}`,
      `Voiture : ${form.car || "-"}`,
      `Ville de départ : ${form.pickupCity || "-"}`,
      `Date début : ${form.startDate || "-"}`,
      `Date fin : ${form.endDate || "-"}`,
      `Note : ${form.note || "-"}`,
    ];

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [form]);

  return (
    <section id="reservation" className="bg-muted/40 px-4 py-16 sm:px-6 sm:py-24">
      <div className="container mx-auto max-w-6xl">
        <div className="grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
          <div className="premium-panel p-6 sm:p-8 lg:p-10">
            <p className="section-label mb-3">Réservation rapide</p>
            <h2 className="font-heading mb-4 text-3xl text-foreground sm:text-4xl">
              Remplissez le formulaire, on reçoit tout directement sur WhatsApp.
            </h2>
            <p className="mb-6 text-sm leading-relaxed text-muted-foreground sm:mb-8 sm:text-base">
              Le client choisit la voiture, renseigne ses dates et ses coordonnées, puis il est redirigé vers WhatsApp avec toutes les informations déjà remplies.
            </p>

            <div className="space-y-3 sm:space-y-4">
              <div className="rounded-2xl border border-border/70 bg-background px-4 py-4 sm:px-5">
                <div className="mb-2 flex items-center gap-3">
                  <CarFront className="h-5 w-5 text-accent" />
                  <p className="font-medium text-foreground">Voiture choisie</p>
                </div>
                <p className="text-sm text-muted-foreground">Le modèle sélectionné peut être envoyé avec la demande.</p>
              </div>
              <div className="rounded-2xl border border-border/70 bg-background px-4 py-4 sm:px-5">
                <div className="mb-2 flex items-center gap-3">
                  <CalendarDays className="h-5 w-5 text-accent" />
                  <p className="font-medium text-foreground">Dates précises</p>
                </div>
                <p className="text-sm text-muted-foreground">Début et fin de location pour éviter les échanges inutiles.</p>
              </div>
              <div className="rounded-2xl border border-border/70 bg-background px-4 py-4 sm:px-5">
                <div className="mb-2 flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-accent" />
                  <p className="font-medium text-foreground">Ville de départ</p>
                </div>
                <p className="text-sm text-muted-foreground">Idéal pour organiser une remise rapide du véhicule.</p>
              </div>
            </div>
          </div>

          <div className="premium-panel p-5 sm:p-6 sm:pt-7 sm:px-8">
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="fullName">Nom complet</Label>
                <Input id="fullName" placeholder="Ex: Youness Allali" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Téléphone</Label>
                <Input id="phone" placeholder="Ex: +212600000000" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>

              <div className="space-y-2">
                <Label>Voiture</Label>
                <Select value={form.car} onValueChange={(value) => setForm({ ...form, car: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choisir un modèle" />
                  </SelectTrigger>
                  <SelectContent>
                    {carOptions.map((car) => (
                      <SelectItem key={car} value={car}>{car}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="pickupCity">Ville de départ</Label>
                <Input id="pickupCity" placeholder="Ex: Casablanca" value={form.pickupCity} onChange={(e) => setForm({ ...form, pickupCity: e.target.value })} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="startDate">Date début</Label>
                <Input id="startDate" type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="endDate">Date fin</Label>
                <Input id="endDate" type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="note">Message complémentaire</Label>
                <Textarea
                  id="note"
                  placeholder="Ex: livraison à l'aéroport, boîte auto obligatoire, etc."
                  className="min-h-[120px]"
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild className="btn-primary h-12 w-full px-6 text-sm sm:w-auto">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  Envoyer la réservation
                </a>
              </Button>
              <Button asChild variant="outline" className="h-12 w-full rounded-xl border-border text-foreground hover:bg-muted sm:w-auto">
                <a href="https://wa.me/212601666665?text=Bonjour%20Baderino%20Car%20!%20J%27ai%20une%20question%20sur%20une%20r%C3%A9servation." target="_blank" rel="noopener noreferrer">
                  Poser une question
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReservationSection;
