import Image from "next/image";

export default function Gallery() {
  const images = [
    { src: "/gallery_chef.jpg", alt: "Chef preparing sushi at the counter", aspect: "aspect-[3/4]" },
    { src: "/gallery_nigiri.jpg", alt: "Close up of otoro nigiri", aspect: "aspect-square" },
    { src: "/hero_sushi_counter.jpg", alt: "The eight-seat counter at Kōgetsu", aspect: "aspect-[16/9]" },
    // Using solid colored blocks for the remaining placeholders to maintain the design
    { src: "", alt: "Seasonal ingredients", aspect: "aspect-square", placeholder: true },
    { src: "", alt: "Interior ambiance", aspect: "aspect-[3/4]", placeholder: true },
    { src: "", alt: "Sake selection", aspect: "aspect-square", placeholder: true },
  ];

  return (
    <div className="flex-1 bg-brand-black flex flex-col pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto w-full">
        <h1 className="text-4xl md:text-5xl font-serif text-brand-cream mb-16 text-center tracking-widest">
          GALLERY
        </h1>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, index) => (
            <div key={index} className="break-inside-avoid relative overflow-hidden group">
              {img.placeholder ? (
                <div className={`w-full ${img.aspect} bg-brand-wood border border-brand-brass/10 flex items-center justify-center`}>
                   <span className="text-brand-cream/30 font-serif text-sm italic tracking-wider">{img.alt}</span>
                </div>
              ) : (
                <div className={`relative w-full ${img.aspect}`}>
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-brand-black/20 group-hover:bg-transparent transition-colors duration-700"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
