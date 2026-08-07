export default function Menu() {
  return (
    <div className="flex-1 bg-brand-wood flex flex-col pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-2xl mx-auto w-full">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-serif text-brand-cream mb-6 tracking-widest">
            THE OMAKASE
          </h1>
          <p className="text-brand-brass tracking-[0.2em] uppercase text-sm">
            $185 per guest
          </p>
        </div>

        <div className="space-y-16">
          <section>
            <h2 className="text-xl font-serif text-brand-brass mb-6 border-b border-brand-brass/20 pb-4 tracking-widest">
              ZENSAI
            </h2>
            <ul className="space-y-4 text-brand-cream/80 font-light">
              <li>Seasonal small plates highlighting the arrival of the current season.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-serif text-brand-brass mb-6 border-b border-brand-brass/20 pb-4 tracking-widest">
              SUNOMONO
            </h2>
            <ul className="space-y-4 text-brand-cream/80 font-light">
              <li>Vinegared delicacies to cleanse and prepare the palate.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-serif text-brand-brass mb-6 border-b border-brand-brass/20 pb-4 tracking-widest">
              NIGIRI
            </h2>
            <ul className="space-y-4 text-brand-cream/80 font-light">
              <li>An 8 to 10 piece progression of seasonal fish, meticulously aged, cured, or served pristine, seasoned precisely by the chef.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-serif text-brand-brass mb-6 border-b border-brand-brass/20 pb-4 tracking-widest">
              WAGYU
            </h2>
            <ul className="space-y-4 text-brand-cream/80 font-light">
              <li>A single course of seared A5 Wagyu, complementing the sequence of the sea.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-serif text-brand-brass mb-6 border-b border-brand-brass/20 pb-4 tracking-widest">
              SOUP
            </h2>
            <ul className="space-y-4 text-brand-cream/80 font-light">
              <li>A traditional clear broth or rich miso to settle the meal.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-serif text-brand-brass mb-6 border-b border-brand-brass/20 pb-4 tracking-widest">
              DESSERT
            </h2>
            <ul className="space-y-4 text-brand-cream/80 font-light">
              <li>A final, seasonal sweet bite.</li>
            </ul>
          </section>
        </div>

        <div className="mt-20 text-center text-sm text-brand-cream/50 italic font-serif">
          Please note that the menu shifts daily. We cannot accommodate dietary restrictions or aversions without 48 hours advance notice.
        </div>
      </div>
    </div>
  );
}
