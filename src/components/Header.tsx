import { useEffect, useState } from "react";
import { business, mapsDirections, navLinks, whatsappLink } from "../data";
import { cn } from "../utils/cn";
import { Logo, PhoneIcon, PinIcon, WhatsAppIcon } from "./ui";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 1280px)");
    const onResize = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  // Unlock body scroll before the browser follows the anchor link
  const closeMenu = () => {
    document.body.style.overflow = "";
    setOpen(false);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b bg-origin-border transition-all duration-500",
          scrolled || open
            ? "border-gold/20 bg-night/95 py-3 backdrop-blur-md"
            : "border-transparent bg-gradient-to-b from-night/80 to-transparent py-5",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#home" onClick={closeMenu} aria-label="Ambey Jwellers home">
            <Logo compact />
          </a>

          <nav className="hidden items-center gap-8 xl:flex" aria-label="Main">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="group relative py-2 text-[0.7rem] uppercase tracking-[0.24em] text-ivory/80 transition-colors hover:text-champagne"
              >
                {link.label}
                <span className="absolute inset-x-0 bottom-0 h-px origin-center scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
            <a href={business.phoneHref} className="btn btn-line-light !min-h-11 !px-5 !py-2.5">
              <PhoneIcon className="h-4 w-4" />
              Call Us
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="-mr-2 flex h-11 w-11 flex-col items-center justify-center gap-[6px] xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span className={cn("h-px w-6 bg-champagne transition-transform duration-300", open && "translate-y-[7px] rotate-45")} />
            <span className={cn("h-px w-6 bg-champagne transition-opacity duration-300", open && "opacity-0")} />
            <span className={cn("h-px w-6 bg-champagne transition-transform duration-300", open && "-translate-y-[7px] -rotate-45")} />
          </button>
        </div>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-40 overflow-y-auto bg-night px-6 pb-28 pt-24 transition-all duration-500 xl:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <nav className="mx-auto flex max-w-md flex-col text-center" aria-label="Mobile">
          {navLinks.map((link, i) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={closeMenu}
              className={cn(
                "border-b border-gold/15 py-3.5 font-display text-3xl text-ivory transition-all duration-500",
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
              )}
              style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
            >
              {link.label}
            </a>
          ))}
          <div className="mt-7 grid grid-cols-3 gap-3 text-[0.65rem] uppercase tracking-[0.2em] text-champagne">
            {[
              { href: business.phoneHref, label: "Call", Icon: PhoneIcon },
              { href: whatsappLink(), label: "WhatsApp", Icon: WhatsAppIcon },
              { href: mapsDirections, label: "Directions", Icon: PinIcon },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="flex flex-col items-center gap-2 border border-gold/30 py-4"
              >
                <Icon className="h-5 w-5" />
                {label}
              </a>
            ))}
          </div>
          <p className="mt-7 font-hindi text-lg text-gold">
            {business.hindi} ({business.hindiOwner})
          </p>
        </nav>
      </div>
    </>
  );
}
