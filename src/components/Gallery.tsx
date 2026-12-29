import { useCallback, useEffect, useRef, useState } from "react";
import { gallery, pexels, whatsappLink, type GalleryCategory } from "../data";
import { cn } from "../utils/cn";
import { ArrowIcon, CloseIcon, Reveal, SectionHeading, WhatsAppIcon } from "./ui";

const filters: ("All" | GalleryCategory)[] = ["All", "Bridal", "Necklaces", "Earrings", "Bangles & Rings"];

export default function Gallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [active, setActive] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const items = filter === "All" ? gallery : gallery.filter((g) => g.category === filter);
  const count = items.length;
  const current = active === null ? null : items[active];
  const isOpen = active !== null;

  const step = useCallback(
    (dir: number) => setActive((i) => (i === null ? i : (i + dir + count) % count)),
    [count],
  );

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      previousFocus?.focus();
    };
  }, [isOpen, step]);

  return (
    <section id="gallery" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          eyebrow="The Gallery"
          title={
            <>
              Moments in <em className="font-normal text-bronze">gold</em>
            </>
          }
          text="An inspiration book of Indian jewellery — find a style you love and ask us about it."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2 sm:gap-3" role="group" aria-label="Filter gallery">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={cn(
                "min-h-11 cursor-pointer border px-4 text-[0.65rem] uppercase tracking-[0.2em] transition-all duration-300 sm:px-6",
                filter === f
                  ? "border-forest bg-forest text-champagne"
                  : "border-gold/40 text-forest hover:border-forest",
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <div key={filter} className="mt-12 columns-2 gap-3 sm:gap-5 md:columns-3 lg:columns-4">
          {items.map((item, i) => (
            <Reveal key={item.id} delay={(i % 4) * 80} className="mb-3 break-inside-avoid sm:mb-5">
              <button
                type="button"
                onClick={() => setActive(i)}
                className={cn("group relative block w-full cursor-zoom-in overflow-hidden bg-sand", item.ratio)}
                aria-label={`View ${item.title}`}
              >
                <img
                  src={pexels(item.id, 700)}
                  alt={`${item.title} — ${item.category} jewellery`}
                  loading="lazy"
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110",
                    item.position,
                  )}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/0 to-transparent opacity-100 transition-opacity duration-500 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100" />
                <span className="absolute inset-x-0 bottom-0 p-3 text-left transition-all duration-500 sm:p-5 lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-visible:translate-y-0 lg:group-focus-visible:opacity-100">
                  <span className="hidden text-[0.6rem] uppercase tracking-[0.26em] text-champagne sm:block">{item.category}</span>
                  <span className="mt-1 block font-display text-lg leading-tight text-ivory sm:text-2xl">{item.title}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-[70] flex flex-col bg-night/97 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setActive(null)}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const delta = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(delta) > 50) step(delta < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="flex justify-end">
            <button
              ref={closeRef}
              type="button"
              onClick={() => setActive(null)}
              className="flex h-11 w-11 cursor-pointer items-center justify-center border border-gold/40 text-champagne hover:bg-gold/10"
              aria-label="Close"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          <div className="flex min-h-0 flex-1 items-center justify-center py-4">
            <img
              key={current.id}
              src={pexels(current.id, 1600)}
              alt={current.title}
              onClick={(e) => e.stopPropagation()}
              className="max-h-full max-w-full animate-rise object-contain shadow-2xl"
            />
          </div>

          <div className="flex items-center justify-between gap-3" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => step(-1)}
              className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center border border-gold/40 text-champagne hover:bg-gold/10"
              aria-label="Previous image"
            >
              <ArrowIcon className="h-5 w-5 rotate-180" />
            </button>
            <div className="text-center">
              <p className="font-display text-xl text-ivory sm:text-2xl">{current.title}</p>
              <a
                href={whatsappLink(`Namaste, I liked the "${current.title}" style on your website. Do you have something similar?`)}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex min-h-9 items-center gap-2 text-[0.65rem] uppercase tracking-[0.24em] text-gold hover:text-champagne"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                Ask about this style
              </a>
            </div>
            <button
              type="button"
              onClick={() => step(1)}
              className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center border border-gold/40 text-champagne hover:bg-gold/10"
              aria-label="Next image"
            >
              <ArrowIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
