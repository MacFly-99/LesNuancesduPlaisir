"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { FadeIn } from "@/components/ui/fade-in";
import { Clock, Info, Loader2 } from "lucide-react";
import { toast } from "sonner";

// On charge Booking en lazy loading
const Booking = dynamic(
  () => import("@/components/marketing/booking").then((mod) => mod.Booking),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center min-h-175 w-full bg-muted/20 rounded-2xl">
        <Loader2 className="w-8 h-8 text-primary animate-spin mb-4" />
        <p className="text-muted-foreground">Chargement du calendrier...</p>
      </div>
    ),
  },
);

const options = [
  {
    label: "Séance de 1h",
    duration: "60 min",
    link: "isaac-beral-wisyap/consultation-de-1h",
  },
  {
    label: "Séance de 1h30",
    duration: "90 min",
    link: "isaac-beral-wisyap/consultation-de-1h30",
  },
];

export function RendezVousClient() {
  const [activeCalLink, setActiveCalLink] = useState(options[0].link);

  useEffect(() => {
    const handleBookingSuccess = () => {
      toast.success("Rendez-vous confirmé !", {
        description: "Un email de confirmation vient de vous être envoyé.",
      });
    };

    window.addEventListener("bookingSuccessful", handleBookingSuccess);
    return () =>
      window.removeEventListener("bookingSuccessful", handleBookingSuccess);
  }, []);

  return (
    <>
      <FadeIn
        delay={0.1}
        className="flex flex-col sm:flex-row justify-center gap-4 mb-8"
      >
        {options.map((option) => (
          <button
            key={option.link}
            onClick={() => setActiveCalLink(option.link)}
            className={`flex items-center justify-center gap-3 px-6 py-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
              activeCalLink === option.link
                ? "bg-primary text-primary-foreground border-primary shadow-md scale-105"
                : "bg-white text-foreground border-border hover:border-primary/50 hover:bg-primary/5"
            }`}
          >
            <Clock
              className={`w-5 h-5 ${
                activeCalLink === option.link ? "text-white" : "text-primary"
              }`}
            />
            <div className="text-left">
              <span className="block font-semibold">{option.label}</span>
              <span
                className={`text-sm ${
                  activeCalLink === option.link
                    ? "text-white/80"
                    : "text-muted-foreground"
                }`}
              >
                {option.duration}
              </span>
            </div>
          </button>
        ))}
      </FadeIn>

      <FadeIn delay={0.15} className="mb-10 max-w-3xl mx-auto">
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4 md:p-5 flex gap-4 items-start">
          <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div className="text-sm text-foreground/80 leading-relaxed">
            <strong className="text-secondary block mb-1">
              Conditions de réservation
            </strong>
            Le règlement de la séance s&apos;effectue directement lors de la
            prise de rendez-vous. Toute annulation doit être effectuée au moins{" "}
            <strong>48 heures à l&apos;avance</strong>. En cas d&apos;absence
            non justifiée (no-show), la séance ne sera ni reportée ni
            remboursée.
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={0.2}>
        <div className="bg-white rounded-3xl p-4 md:p-8 shadow-xl border border-border/50 min-h-175">
          <Booking key={activeCalLink} calLink={activeCalLink} />
        </div>
      </FadeIn>
    </>
  );
}
