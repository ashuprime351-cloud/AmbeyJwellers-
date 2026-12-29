import { collections, whatsappLink } from "../data";
import { cn } from "../utils/cn";
import { ArrowIcon, Reveal, SectionHeading } from "./ui";

const marqueeWords = ["Gold", "Bridal", "Traditional", "Diamond", "Earrings", "Rings", "Bangles"];

export function Marquee() {
  return (
    <div className="overflow-hidden border-y border-gold/30 bg-forest py-4" aria-hidden>
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {[...marqueeWords, ...marqueeWords].map((word, i) => (
              <span key={i} className="flex items-center font-display text-xl italic text-champagne/90">
                <span className="px-7">{word}</span>
                <span className="text-xs not-italic text-gold">◆</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Collections() {
  return (
    <section id="collections" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          eyebrow="Our Collections"
          title={
            <>
              Jewels for every <em className="font-normal text-bronze">celebration</em>
            </>
          }
          text="From the grandeur of the bridal trousseau to the quiet shine of an everyday ring. Tap any collection to enquire on WhatsApp."
        />

        <div className="mt-14 grid auto-rows-[260px] grid-cols-2 gap-3 sm:auto-rows-[380px] sm:gap-5 lg:auto-rows-[440px] lg:grid-cols-4">
          {collections.map((item, i) => (
            <Reveal key={item.name} delay={(i % 4) * 90} className={cn(item.wide && "col-span-2")}>
              <a
                href={whatsappLink(`Namaste, I am interested in your ${item.name} jewellery collection.`)}
                target="_blank"
                rel="noreferrer"
                aria-label={`Enquire about the ${item.name} collection on WhatsApp`}
                className="group relative block h-full overflow-hidden bg-forest"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night/95 via-night/25 to-transparent transition-opacity duration-500" />
                <div className="pointer-events-none absolute inset-2 border border-champagne/25 transition-all duration-500 group-hover:inset-3 group-hover:border-champagne/70 sm:inset-3 sm:group-hover:inset-4" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                  <h3 className="font-display text-2xl font-medium text-ivory sm:text-4xl">{item.name}</h3>
                  <p className="mt-1 text-xs leading-snug text-ivory/70 sm:text-sm">{item.line}</p>
                  <span className="mt-3 inline-flex items-center gap-2 text-[0.6rem] uppercase tracking-[0.28em] text-champagne sm:text-[0.65rem]">
                    Enquire
                    <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-2" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
