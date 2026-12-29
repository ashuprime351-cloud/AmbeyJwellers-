import { pexels } from "../data";
import { Reveal, SectionHeading } from "./ui";

const reasons = [
  {
    title: "Fine Craftsmanship",
    text: "Attention to the smallest detail — filigree, stone setting and finish that reward a closer look.",
    icon: <path d="M6 3h12l4 6-10 12L2 9l4-6Zm-4 6h20M9 3 7.5 9 12 21l4.5-12L15 3" />,
  },
  {
    title: "Timeless Elegance",
    text: "Pieces chosen to stay graceful well beyond a single season or trend.",
    icon: <path d="M12 2v4m0 12v4M2 12h4m12 0h4M12 7l1.6 3.4L17 12l-3.4 1.6L12 17l-1.6-3.4L7 12l3.4-1.6L12 7ZM5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2" />,
  },
  {
    title: "Traditional Designs",
    text: "Temple motifs, jhumkas, kadas and bridal sets rooted in the beauty of Indian heritage.",
    icon: <path d="M3 21h18M5 21V11c0-5 4-6 7-9 3 3 7 4 7 9v10M9 21v-7a3 3 0 0 1 6 0v7" />,
  },
  {
    title: "Personal Attention",
    text: "A warm, unhurried welcome and honest guidance to suit your occasion and budget.",
    icon: <path d="M12 21s-8-4.9-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.1-8 11-8 11Z" />,
  },
];

function Card({ reason, index }: { reason: (typeof reasons)[number]; index: number }) {
  return (
    <Reveal delay={index * 90}>
      <article className="group h-full border border-gold/20 bg-white/[0.02] px-6 py-8 text-center transition-all duration-500 hover:-translate-y-1 hover:border-gold/70 hover:bg-white/[0.05]">
        <span className="mx-auto flex h-14 w-14 rotate-45 items-center justify-center border border-gold/60 transition-colors duration-500 group-hover:bg-gold">
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6 -rotate-45 text-champagne transition-colors duration-500 group-hover:text-night"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            {reason.icon}
          </svg>
        </span>
        <h3 className="mt-7 font-display text-[1.7rem] leading-tight text-ivory">{reason.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-ivory/75">{reason.text}</p>
      </article>
    </Reveal>
  );
}

export default function WhyUs() {
  return (
    <section id="why-us" className="relative bg-night py-20 sm:py-28">
      <div
        className="absolute inset-0 opacity-70 [background:radial-gradient(60%_50%_at_50%_0%,#0c4232,transparent)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          light
          eyebrow="Why Choose Us"
          title={
            <>
              The art of <em className="text-foil pr-1 font-normal">being treasured</em>
            </>
          }
          text="Craftsmanship, elegance and traditional design — the three things we never compromise on."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-[1fr_1.15fr_1fr]">
          <div className="grid gap-5">
            <Card reason={reasons[0]} index={0} />
            <Card reason={reasons[1]} index={1} />
          </div>
          <Reveal className="order-first md:col-span-2 lg:order-none lg:col-span-1">
            <div className="mx-auto h-full max-w-md rounded-t-full border border-gold/50 p-2.5">
              <img
                src={pexels(14555276, 900)}
                alt="Bride in layered gold and emerald jewellery with maang tikka"
                loading="lazy"
                className="aspect-[3/4] h-full w-full rounded-t-full object-cover lg:aspect-auto lg:min-h-[560px]"
              />
            </div>
          </Reveal>
          <div className="grid gap-5 md:col-span-2 md:grid-cols-2 lg:col-span-1 lg:grid-cols-1">
            <Card reason={reasons[2]} index={2} />
            <Card reason={reasons[3]} index={3} />
          </div>
        </div>
      </div>
    </section>
  );
}
