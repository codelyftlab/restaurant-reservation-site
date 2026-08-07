import Link from "next/link";
import Image from "next/image";
import { FadeIn } from "@/components/animations/FadeIn";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero_sushi_counter.jpg"
            alt="Kōgetsu Sushi Counter"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-black/60 via-brand-black/20 to-brand-black" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <FadeIn delay={0.2}>
            <h1 className="text-6xl md:text-8xl font-serif text-brand-cream mb-6 tracking-widest">
              紅月
            </h1>
          </FadeIn>
          <FadeIn delay={0.4}>
            <p className="text-lg md:text-xl text-brand-brass tracking-[0.2em] uppercase mb-10">
              An eight-seat counter. One moon. No two nights the same.
            </p>
          </FadeIn>
          <FadeIn delay={0.6}>
            <div className="w-1px h-24 bg-brand-brass/50 mx-auto mb-10"></div>
            <Link
              href="/reserve"
              className="inline-block border border-brand-brass text-brand-brass px-10 py-4 tracking-widest uppercase hover:bg-brand-brass hover:text-brand-black transition-all duration-500"
            >
              Request a Seat
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-32 px-6 bg-brand-black">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-3xl font-serif mb-8 text-brand-cream">
              The Edomae Tradition, Refined
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-brand-cream/80 leading-loose mb-12">
              At Kōgetsu, we believe in the singular moment. Every evening, we prepare a menu dictated entirely by the season, the day's catch, and the careful pacing of the omakase progression. There is no menu to peruse, only a journey to experience.
            </p>
          </FadeIn>
          <FadeIn delay={0.4}>
            <Link
              href="/about"
              className="text-brand-brass tracking-widest uppercase text-sm hover:text-brand-cream transition-colors border-b border-brand-brass pb-1 hover:border-brand-cream"
            >
              Discover our story
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
