import { pexels, whatsappLink } from "../data";
import { Ornament, Reveal, WhatsAppIcon } from "./ui";

export default function BridalFeature() {
  return (
    <section className="overflow-hidden bg-forest text-ivory" aria-labelledby="bridal-title">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-md pb-10 pr-8 sm:pr-14 lg:max-w-lg">
          <div className="overflow-hidden rounded-t-full border border-gold/50 p-2.5">
            <img
              src={pexels(29368868, 1000)}
              alt="Indian bride wearing a kundan choker, maang tikka and statement earrings"
              loading="lazy"
              className="aspect-[3/4] w-full rounded-t-full object-cover"
            />
          </div>
          <img
            src={pexels(30929039, 500)}
            alt="Layered bridal necklaces and earrings"
            loading="lazy"
            className="absolute bottom-0 right-0 aspect-[4/5] w-2/5 border-[6px] border-forest object-cover shadow-2xl"
          />
        </Reveal>

        <Reveal className="text-center lg:text-left" delay={150}>
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.36em] text-gold">The Bridal Edit</p>
          <h2 id="bridal-title" className="mt-4 font-display text-4xl font-medium leading-[1.08] sm:text-5xl lg:text-6xl">
            Adorned for the day <br className="hidden sm:block" />
            you'll <em className="text-foil pr-1 font-normal">always remember</em>
          </h2>
          <Ornament className="mt-6" />
          <p className="mx-auto mt-6 max-w-md leading-relaxed text-ivory/70 lg:mx-0">
            A bride's jewellery is more than adornment — it is blessing, heritage and memory. Visit us with your family
            and put together the look that is truly yours.
          </p>
          <ul className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-x-6 text-left font-display text-xl text-champagne lg:mx-0">
            {["Choker & Rani Haar", "Maang Tikka", "Nath", "Jhumkas", "Bangles & Kadas", "Rings"].map((piece) => (
              <li key={piece} className="flex items-center gap-3 border-b border-gold/20 py-3">
                <span className="text-[0.55rem] text-gold">◆</span>
                {piece}
              </li>
            ))}
          </ul>
          <a
            href={whatsappLink("Namaste, I would like to discuss bridal jewellery.")}
            target="_blank"
            rel="noreferrer"
            className="btn btn-gold mt-10 w-full sm:w-auto"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Plan Your Bridal Look
          </a>
        </Reveal>
      </div>
    </section>
  );
}
