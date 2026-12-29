import { business } from "../data";
import { ArrowIcon, Stars } from "./ui";

export default function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-night pt-[4.5rem] lg:justify-center lg:pt-0">
      {/* Photograph: stacked above the copy on phones/tablets, full-bleed on desktop */}
      <div className="relative h-[46svh] min-h-[300px] w-full shrink-0 overflow-hidden lg:absolute lg:inset-0 lg:h-full">
        <picture>
          <source media="(min-width: 1024px)" srcSet="images/hero.jpg" />
          <img
            src="images/hero-mobile.jpg"
            alt="Intricate Indian gold bridal necklace with jhumka earrings on deep emerald velvet"
            className="h-full w-full animate-kenburns object-cover object-center lg:object-right"
            fetchPriority="high"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-t from-night via-transparent via-40% to-transparent lg:bg-gradient-to-r lg:from-night lg:via-night/55 lg:via-40% lg:to-transparent lg:to-65%" />
        <div className="absolute inset-x-0 bottom-0 hidden h-40 bg-gradient-to-t from-night/80 to-transparent lg:block" />
      </div>

      <div className="relative z-10 mx-auto -mt-10 w-full max-w-7xl px-5 pb-14 sm:px-8 lg:mt-0 lg:pb-24 lg:pt-32">
        <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
          <p className="animate-rise font-hindi text-lg text-gold sm:text-xl">
            {business.hindi} <span className="text-gold/70">({business.hindiOwner})</span>
          </p>
          <h1
            className="mt-3 animate-rise font-display text-[clamp(3rem,13vw,4.5rem)] font-medium leading-[0.98] text-ivory lg:text-[clamp(4rem,5.6vw,6rem)]"
            style={{ animationDelay: "150ms" }}
          >
            Elegance That <br />
            Lasts <em className="text-foil pr-2 font-normal">Forever</em>
          </h1>
          <p
            className="mx-auto mt-6 max-w-md animate-rise text-base leading-relaxed text-ivory/75 sm:text-lg lg:mx-0"
            style={{ animationDelay: "300ms" }}
          >
            Gold, bridal and traditional jewellery chosen with care in the heart of Satna — made for your most treasured
            moments, and for every generation after.
          </p>
          <div
            className="mt-8 flex animate-rise flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start"
            style={{ animationDelay: "450ms" }}
          >
            <a href="#collections" className="btn btn-gold group">
              Explore Collection
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="btn btn-line-light">
              Contact Us
            </a>
          </div>
          <a
            href="#reviews"
            className="mt-9 inline-flex animate-rise items-center gap-4 border-t border-gold/25 pt-5"
            style={{ animationDelay: "600ms" }}
          >
            <span className="font-display text-4xl text-champagne">{business.rating}</span>
            <span className="text-left">
              <Stars />
              <span className="mt-1 block text-[0.65rem] uppercase tracking-[0.3em] text-ivory/60">Google Rating</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
