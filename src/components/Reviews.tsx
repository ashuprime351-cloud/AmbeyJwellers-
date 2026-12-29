import { business, mapsListing, pexels, reviews } from "../data";
import { Ornament, Reveal, SectionHeading, Stars } from "./ui";

export default function Reviews() {
  return (
    <section id="reviews" className="bg-sand py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Customer Love"
          title={
            <>
              Rated <em className="font-normal text-bronze">five out of five</em>
            </>
          }
        />

        <Reveal className="mt-14">
          <div className="grid overflow-hidden bg-white shadow-2xl shadow-forest/10 md:grid-cols-[1fr_1.2fr_1fr]">
            <img
              src={pexels(38961898, 700)}
              alt="Hands with mehendi adorned with gold rings and bangles"
              loading="lazy"
              className="hidden h-full min-h-[440px] w-full object-cover md:block"
            />
            <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
              <p className="font-display text-[7rem] font-medium leading-none text-forest sm:text-[8.5rem]">{business.rating}</p>
              <div className="mt-2">
                <Stars className="h-7 w-7" />
              </div>
              <p className="mt-4 text-[0.7rem] uppercase tracking-[0.34em] text-ink/60">Google Rating</p>
              <Ornament className="mt-6" />
              <p className="mt-6 max-w-xs font-display text-2xl italic leading-snug text-forest">
                Thank you, Satna, for your trust and affection.
              </p>
              <a href={mapsListing} target="_blank" rel="noreferrer" className="btn btn-emerald mt-8">
                View on Google
              </a>
              <p className="mt-4 max-w-xs text-sm text-ink/70">Shopped with us? We would love to hear your experience.</p>
            </div>
            <img
              src={pexels(39469081, 700)}
              alt="Wedding ritual with bangles and gold rings"
              loading="lazy"
              className="h-56 w-full object-cover md:h-full"
            />
          </div>
        </Reveal>

        {reviews.length > 0 && (
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {reviews.map((review, i) => (
              <Reveal key={review.name} delay={(i % 3) * 100}>
                <figure className="h-full border border-gold/30 bg-ivory p-8 text-center">
                  <Stars />
                  <blockquote className="mt-4 font-display text-xl italic leading-snug text-forest">“{review.text}”</blockquote>
                  <figcaption className="mt-5 text-[0.65rem] uppercase tracking-[0.28em] text-bronze">{review.name}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
