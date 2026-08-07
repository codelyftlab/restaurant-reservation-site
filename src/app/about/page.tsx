import type { Metadata } from "next";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animations/Stagger";

export const metadata: Metadata = {
  title: "Our Story",
  description: "Learn about the philosophy and history behind Kōgetsu, our Edomae omakase counter in Seattle.",
};

export default function About() {
  return (
    <div className="flex-1 bg-brand-black flex flex-col pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-3xl mx-auto w-full">
        <FadeIn>
          <h1 className="text-4xl md:text-5xl font-serif text-brand-cream mb-12 text-center tracking-widest">
            OUR STORY
          </h1>
          <div className="w-1px h-24 bg-brand-brass/30 mx-auto mb-16"></div>
        </FadeIn>

        <StaggerContainer className="space-y-12 text-brand-cream/80 leading-loose text-lg font-light">
          <StaggerItem>
            <p>
              Kōgetsu was founded by a chef who trained for over a decade in Tokyo's Edomae sushi tradition. Bringing an intimate eight-seat counter concept to Seattle, the intention was simple: to remove all distractions between the craft and the guest.
            </p>
          </StaggerItem>
          <StaggerItem>
            <p>
              The name Kōgetsu (紅月) translates to "crimson moon" — a reference to the way moonlight falls on water, shifting and unique in every passing moment. In the same spirit, our nightly omakase menu shifts with the season and the day's catch. It is never printed, and never repeated in exactly the same way.
            </p>
          </StaggerItem>
          <StaggerItem>
            <p>
              Reservations are strictly limited to two seatings a night. This ensures that every piece of nigiri is served at the precise temperature and moment it was meant to be consumed, preserving the integrity of the counter experience.
            </p>
          </StaggerItem>
        </StaggerContainer>

        <FadeIn delay={0.4} className="mt-24 text-center">
          <h2 className="text-2xl font-serif text-brand-brass mb-6">The Chef's Philosophy</h2>
          <p className="text-brand-cream/60 max-w-xl mx-auto italic font-serif">
            "We do not seek to innovate for the sake of novelty. We seek to perfect the tradition we have inherited."
          </p>
        </FadeIn>
      </div>
    </div>
  );
}
