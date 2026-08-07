import type { Metadata } from "next";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animations/Stagger";

export const metadata: Metadata = {
  title: "Contact & Location",
  description: "Find hours, location, and contact information for Kōgetsu omakase in Seattle.",
};

export default function Contact() {
  return (
    <div className="flex-1 bg-brand-black flex flex-col pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-6xl mx-auto w-full">
        <FadeIn>
          <h1 className="text-4xl md:text-5xl font-serif text-brand-cream mb-16 text-center tracking-widest">
            CONTACT
          </h1>
        </FadeIn>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <StaggerContainer className="flex flex-col space-y-12 order-2 lg:order-1">
            <StaggerItem>
              <h2 className="text-xl font-serif text-brand-brass mb-6 tracking-widest uppercase">
                Location
              </h2>
              <p className="text-brand-cream/80 leading-relaxed font-light text-lg">
                1204 Pine Street<br />
                Seattle, WA 98101
              </p>
              <p className="mt-4 text-brand-cream/60 text-sm italic font-serif">
                Located through the unmarked black door next to the gallery.
              </p>
            </StaggerItem>

            <StaggerItem>
              <h2 className="text-xl font-serif text-brand-brass mb-6 tracking-widest uppercase">
                Hours & Service
              </h2>
              <p className="text-brand-cream/80 leading-relaxed font-light text-lg">
                Tuesday – Sunday<br />
                Two seatings nightly: 5:30 PM and 8:30 PM<br />
                Closed Mondays
              </p>
            </StaggerItem>

            <StaggerItem>
              <h2 className="text-xl font-serif text-brand-brass mb-6 tracking-widest uppercase">
                Inquiries
              </h2>
              <p className="text-brand-cream/80 leading-relaxed font-light text-lg">
                reservations@kogetsu.com<br />
                (206) 555-0192
              </p>
              <a href="#" className="inline-block mt-4 text-brand-brass hover:text-brand-cream transition-colors">
                @kogetsu.omakase
              </a>
            </StaggerItem>
          </StaggerContainer>

          <FadeIn delay={0.4} direction="left" className="h-[400px] lg:h-auto min-h-[400px] bg-brand-wood border border-brand-brass/20 order-1 lg:order-2 relative p-2">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2689.704289895015!2d-122.3276856843697!3d47.61314487918512!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54906ab2d5b6a7b7%3A0x6bcbd5cb3a51f33b!2sPine%20St%2C%20Seattle%2C%20WA!5e0!3m2!1sen!2sus!4v1652391030239!5m2!1sen!2sus" 
              className="w-full h-full grayscale opacity-80 mix-blend-luminosity" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps Location"
            ></iframe>
            <div className="absolute inset-0 pointer-events-none bg-brand-black/20 mix-blend-overlay"></div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
