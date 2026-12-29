import { business, collections, mapsDirections, navLinks, whatsappLink } from "../data";
import { Logo, Ornament, PhoneIcon, PinIcon, WhatsAppIcon } from "./ui";

export default function Footer() {
  const heading = "text-[0.65rem] font-medium uppercase tracking-[0.34em] text-gold";
  const link = "inline-block py-1.5 text-sm text-ivory/75 transition-all hover:translate-x-1 hover:text-champagne";

  return (
    <footer className="border-t border-gold/40 bg-night pb-28 text-ivory lg:pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="py-16 text-center">
          <Ornament />
          <p className="mt-6 font-display text-4xl italic sm:text-5xl">Elegance That Lasts Forever</p>
          <p className="mt-4 font-hindi text-2xl text-gold">
            {business.hindi} ({business.hindiOwner})
          </p>
        </div>

        <div className="grid grid-cols-2 gap-10 border-t border-gold/15 py-14 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div className="col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/60">
              Gold, bridal, traditional and diamond jewellery in Satna, Madhya Pradesh. Rated {business.rating}/5 on
              Google.
            </p>
          </div>
          <div>
            <h3 className={heading}>Explore</h3>
            <ul className="mt-4">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className={link}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={heading}>Collections</h3>
            <ul className="mt-4">
              {collections.map((c) => (
                <li key={c.name}>
                  <a href="#collections" className={link}>
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 lg:col-span-1">
            <h3 className={heading}>Contact</h3>
            <ul className="mt-4 space-y-4 text-sm text-ivory/70">
              <li>
                <a href={business.phoneHref} className="flex items-center gap-3 hover:text-champagne">
                  <PhoneIcon className="h-4 w-4 shrink-0 text-gold" />
                  {business.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-champagne">
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-gold" />
                  WhatsApp us
                </a>
              </li>
              <li>
                <a href={mapsDirections} target="_blank" rel="noreferrer" className="flex gap-3 leading-relaxed hover:text-champagne">
                  <PinIcon className="mt-1 h-4 w-4 shrink-0 text-gold" />
                  <span>{business.addressLines.join(" ")}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-gold/15 pt-8 text-center text-xs text-ivory/45 sm:flex-row sm:justify-between sm:text-left">
          <p>
            © {new Date().getFullYear()} {business.name} ({business.owner}). All rights reserved.
          </p>
          <p>Photographs are for design inspiration; actual pieces may vary.</p>
        </div>
      </div>
    </footer>
  );
}

export function QuickActions() {
  return (
    <>
      {/* Phone & tablet: sticky action bar */}
      <div className="fixed inset-x-0 bottom-0 z-[60] grid grid-cols-3 border-t border-gold/40 bg-night/95 pb-[env(safe-area-inset-bottom)] text-[0.65rem] uppercase tracking-[0.2em] text-champagne backdrop-blur lg:hidden">
        <a href={business.phoneHref} className="flex flex-col items-center gap-1.5 py-3">
          <PhoneIcon className="h-5 w-5" />
          Call
        </a>
        <a href={whatsappLink()} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1.5 bg-gold py-3 font-medium text-night">
          <WhatsAppIcon className="h-5 w-5" />
          WhatsApp
        </a>
        <a href={mapsDirections} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1.5 py-3">
          <PinIcon className="h-5 w-5" />
          Directions
        </a>
      </div>

      {/* Desktop: floating buttons */}
      <div className="fixed bottom-6 right-6 z-[60] hidden flex-col gap-3 lg:flex">
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1faf54] text-white shadow-xl shadow-black/30 transition-transform hover:scale-110"
        >
          <WhatsAppIcon className="h-7 w-7" />
        </a>
        <a
          href={business.phoneHref}
          aria-label={`Call ${business.phoneDisplay}`}
          className="flex h-14 w-14 items-center justify-center rounded-full border border-gold bg-forest text-champagne shadow-xl shadow-black/30 transition-transform hover:scale-110"
        >
          <PhoneIcon className="h-6 w-6" />
        </a>
      </div>
    </>
  );
}
