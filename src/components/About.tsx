import { business, pexels } from "../data";
import { Ornament, Reveal } from "./ui";

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24">
        <Reveal className="relative mx-auto w-full max-w-lg pb-14 pl-3 sm:pl-6">
          <div className="absolute bottom-24 left-0 right-12 top-8 border border-gold/60" aria-hidden />
          <img
            src="images/craft.jpg"
            alt="Goldsmith's hands crafting an intricate gold necklace at a workbench"
            loading="lazy"
            className="relative ml-auto aspect-[4/5] w-[92%] object-cover shadow-2xl shadow-forest/20"
          />
          <img
            src={pexels(14825057, 500)}
            alt="Gold jhumka and ear chain worn with fresh flowers"
            loading="lazy"
            className="absolute bottom-0 left-0 aspect-square w-[44%] border-8 border-ivory object-cover shadow-xl"
          />
        </Reveal>

        <Reveal className="text-center lg:text-left" delay={150}>
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.36em] text-bronze">About Us</p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-[1.08] text-forest sm:text-5xl lg:text-6xl">
            A jeweller your family <em className="font-normal text-bronze">can call its own</em>
          </h2>
          <p className="mt-5 font-hindi text-xl text-emerald">
            {business.hindi} ({business.hindiOwner})
          </p>
          <Ornament className="mt-5" />
          <div className="mx-auto mt-6 max-w-xl space-y-4 leading-relaxed text-ink/75 lg:mx-0">
            <p>
              Ambey Jwellers, led by <strong className="font-medium text-forest">Pawan Soni</strong>, is a jewellery
              house in Nai Basti, Hanuman Nagar, Satna. We believe a piece of jewellery should feel as special years
              from now as it does the day you first wear it.
            </p>
            <p>
              Whether you are preparing for a wedding, choosing a gift or adding to the family's treasures, we welcome
              you to sit with us, take your time and find the design that speaks to you.
            </p>
          </div>
          <blockquote className="mx-auto mt-8 max-w-md border-y border-gold/40 py-5 font-display text-2xl italic leading-snug text-forest lg:mx-0">
            “Every ornament carries a story. Ours is to help you begin it beautifully.”
          </blockquote>
          <a href="#contact" className="btn btn-emerald mt-9">
            Visit Our Store
          </a>
        </Reveal>
      </div>
    </section>
  );
}
