import type { Metadata } from "next";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animations/Stagger";

export const metadata: Metadata = {
  title: "Omakase Menu",
  description: "Experience our seasonal Edomae omakase progression, featuring pristine nigiri and seared Wagyu.",
};

export default function Menu() {
  return (
    <div className="flex-1 bg-brand-black flex flex-col pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-3xl mx-auto w-full text-center">
        <FadeIn>
          <h1 className="text-4xl md:text-5xl font-serif text-brand-cream mb-12 tracking-widest uppercase">
            Omakase
          </h1>
          <div className="w-[1px] h-16 bg-brand-brass/30 mx-auto mb-16"></div>
        </FadeIn>
        
        <FadeIn delay={0.2}>
          <p className="text-brand-cream/80 leading-loose text-lg font-light mb-20 max-w-2xl mx-auto">
            At Kōgetsu, we believe in the singular moment. Every evening, we prepare a menu dictated entirely by the season, the day's catch, and the careful pacing of the omakase progression. There is no menu to peruse, only a journey to experience. Below is a sample of our progression.
          </p>
        </FadeIn>

        <StaggerContainer className="space-y-16 font-serif text-brand-cream">
          <StaggerItem>
            <h2 className="text-2xl text-brand-brass mb-4 tracking-widest uppercase">Zensai</h2>
            <p className="text-brand-cream/60 font-sans tracking-widest uppercase text-xs">2-3 Seasonal Small Plates</p>
          </StaggerItem>

          <StaggerItem>
            <h2 className="text-2xl text-brand-brass mb-4 tracking-widest uppercase">Sunomono</h2>
            <p className="text-brand-cream/60 font-sans tracking-widest uppercase text-xs">Vinegared Dishes</p>
          </StaggerItem>

          <StaggerItem>
            <h2 className="text-2xl text-brand-brass mb-6 tracking-widest uppercase">Nigiri Progression</h2>
            <p className="text-brand-cream/60 font-sans tracking-widest uppercase text-xs mb-8">8-10 Pieces</p>
            <ul className="text-brand-cream/80 font-sans font-light leading-loose space-y-2">
              <li>Hirame (Flounder)</li>
              <li>Kinmedai (Golden Eye Snapper)</li>
              <li>Shima Aji (Striped Jack)</li>
              <li>Akami (Lean Tuna)</li>
              <li>Chu-Toro (Medium Fatty Tuna)</li>
              <li>O-Toro (Fatty Tuna)</li>
              <li>Kohada (Gizzard Shad)</li>
              <li>Kuruma Ebi (Tiger Prawn)</li>
              <li>Uni (Sea Urchin)</li>
              <li>Anago (Sea Eel)</li>
            </ul>
          </StaggerItem>

          <StaggerItem>
            <h2 className="text-2xl text-brand-brass mb-4 tracking-widest uppercase">Wagyu Course</h2>
            <p className="text-brand-cream/60 font-sans tracking-widest uppercase text-xs">Seared A5 Wagyu Beef</p>
          </StaggerItem>

          <StaggerItem>
            <h2 className="text-2xl text-brand-brass mb-4 tracking-widest uppercase">Soup</h2>
            <p className="text-brand-cream/60 font-sans tracking-widest uppercase text-xs">Clear Broth</p>
          </StaggerItem>

          <StaggerItem>
            <h2 className="text-2xl text-brand-brass mb-4 tracking-widest uppercase">Dessert</h2>
            <p className="text-brand-cream/60 font-sans tracking-widest uppercase text-xs">Seasonal Item</p>
          </StaggerItem>
        </StaggerContainer>

        <FadeIn delay={0.4}>
          <div className="mt-24 pt-12 border-t border-brand-brass/20">
            <p className="text-brand-cream text-xl font-serif tracking-widest uppercase">
              $185 <span className="text-brand-cream/60 text-sm font-sans">per guest</span>
            </p>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
