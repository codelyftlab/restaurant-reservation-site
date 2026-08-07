export default function Reserve() {
  return (
    <div className="flex-1 bg-brand-black flex flex-col pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-3xl mx-auto w-full text-center mt-12 md:mt-24">
        <h1 className="text-4xl md:text-5xl font-serif text-brand-cream mb-8 tracking-widest uppercase">
          Coming Soon
        </h1>
        <h2 className="text-xl md:text-2xl font-serif text-brand-brass mb-12 tracking-widest uppercase">
          Kōgetsu
        </h2>
        
        <div className="w-[1px] h-16 bg-brand-brass/50 mx-auto mb-12"></div>
        
        <p className="text-brand-cream/80 leading-loose font-light text-lg">
          Online reservations launching soon — please call <a href="tel:2065550192" className="text-brand-brass hover:text-brand-cream transition-colors">(206) 555-0192</a> to book.
        </p>
      </div>
    </div>
  );
}
