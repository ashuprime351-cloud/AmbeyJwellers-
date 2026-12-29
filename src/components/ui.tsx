import { useEffect, useRef, useState, type ReactNode, type SVGProps } from "react";
import { cn } from "../utils/cn";

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("reveal", visible && "is-visible", className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function Ornament({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3 text-gold", className)} aria-hidden>
      <span className="h-px w-10 bg-gradient-to-r from-transparent to-current" />
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
        <path d="M12 0c1.2 7 5 10.8 12 12-7 1.2-10.8 5-12 12-1.2-7-5-10.8-12-12C7 10.8 10.8 7 12 0Z" />
      </svg>
      <span className="h-px w-10 bg-gradient-to-l from-transparent to-current" />
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  light,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  light?: boolean;
}) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <p className={cn("text-[0.7rem] font-medium uppercase tracking-[0.36em]", light ? "text-champagne/80" : "text-bronze")}>
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-4 font-display text-4xl font-medium leading-[1.08] sm:text-5xl lg:text-6xl",
          light ? "text-ivory" : "text-forest",
        )}
      >
        {title}
      </h2>
      <Ornament className="mt-5" />
      {text && (
        <p className={cn("mx-auto mt-5 max-w-xl text-base leading-relaxed", light ? "text-ivory/70" : "text-ink/80")}>{text}</p>
      )}
    </Reveal>
  );
}

export function Logo({ compact }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <svg viewBox="0 0 48 48" className={cn("shrink-0 text-gold", compact ? "h-10 w-10" : "h-12 w-12")} aria-hidden>
        <path d="M24 2 46 24 24 46 2 24Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M24 7 41 24 24 41 7 24Z" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.6" />
        <text x="24" y="32" textAnchor="middle" fontSize="23" fill="#e9d5a6" style={{ fontFamily: "var(--font-display)" }}>
          A
        </text>
      </svg>
      <span className="leading-none">
        <span className="block whitespace-nowrap font-display text-[1.35rem] font-semibold tracking-[0.08em] text-ivory">
          AMBEY JWELLERS
        </span>
        <span className="mt-1.5 block text-[0.6rem] uppercase tracking-[0.42em] text-gold">Pawan Soni · Satna</span>
      </span>
    </span>
  );
}

type IconProps = SVGProps<SVGSVGElement>;

const stroke = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export const PhoneIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
  </svg>
);

export const WhatsAppIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88a9.83 9.83 0 0 1 6.98 2.9 9.82 9.82 0 0 1 2.9 6.99c-.01 5.45-4.44 9.88-9.89 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9a11.82 11.82 0 0 0-3.48-8.41Z" />
  </svg>
);

export const PinIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export const ArrowIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const StarIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="m12 2 3 6.3 6.9 1-5 4.8 1.2 6.9-6.1-3.3L5.9 21l1.2-6.9-5-4.8 6.9-1L12 2Z" />
  </svg>
);

export const CloseIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export function Stars({ className }: { className?: string }) {
  return (
    <span className="inline-flex gap-1 text-gold" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} className={cn("h-4 w-4", className)} />
      ))}
    </span>
  );
}
