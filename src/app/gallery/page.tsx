import Image from "next/image";
import type { Metadata } from "next";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animations/Stagger";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A visual glimpse into the Kōgetsu experience, featuring our omakase counter and signature dishes.",
};

export default function Gallery() {
  const images = [
    { src: "/gallery_counter_1786106595433.jpg", alt: "Omakase Counter", className: "col-span-1 md:col-span-2 lg:col-span-2 aspect-[16/9]" },
    { src: "/gallery_chef_1786106610668.jpg", alt: "Chef at work", className: "col-span-1 aspect-[3/4]" },
    { src: "/gallery_nigiri_1786106623395.jpg", alt: "Premium Nigiri", className: "col-span-1 aspect-square" },
    { src: "/gallery_ambiance_1786106646037.jpg", alt: "Interior Ambiance", className: "col-span-1 aspect-[3/4]" },
    { src: "/gallery_wagyu_1786106634323.jpg", alt: "Seared Wagyu Course", className: "col-span-1 md:col-span-2 lg:col-span-2 aspect-[16/9]" },
    { src: "/gallery_ingredients_1786106658764.jpg", alt: "Seasonal Ingredients", className: "col-span-1 aspect-square lg:col-start-3" }
  ];

  return (
    <div className="flex-1 bg-brand-black flex flex-col pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-6xl mx-auto w-full">
        <FadeIn>
          <h1 className="text-4xl md:text-5xl font-serif text-brand-cream mb-12 text-center tracking-widest uppercase">
            Gallery
          </h1>
          <div className="w-[1px] h-16 bg-brand-brass/30 mx-auto mb-16"></div>
        </FadeIn>
        
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto">
          {images.map((img, i) => (
            <StaggerItem key={i} className={`relative overflow-hidden border border-brand-brass/20 group ${img.className}`}>
              <Image 
                src={img.src} 
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-brand-black/20 group-hover:bg-transparent transition-colors duration-700"></div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </div>
  );
}
