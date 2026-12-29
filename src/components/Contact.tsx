import { useState, type FormEvent } from "react";
import { business, collections, mapsDirections, mapsEmbed, pexels, whatsappLink } from "../data";
import { ArrowIcon, PhoneIcon, PinIcon, Reveal, SectionHeading, WhatsAppIcon } from "./ui";

const field =
  "w-full border-0 border-b border-forest/25 bg-transparent px-0 py-3 text-base font-light text-ink placeholder:text-ink/40 focus:border-bronze focus:outline-none";

export default function Contact() {
  const [name, setName] = useState("");
  const [interest, setInterest] = useState("Bridal");
  const [note, setNote] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const message = [
      `Namaste Ambey Jwellers, my name is ${name.trim()}.`,
      `I am interested in ${interest} jewellery.`,
      note.trim(),
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  };

  const channels = [
    { label: "Call Us", value: business.phoneDisplay, href: business.phoneHref, Icon: PhoneIcon, external: false },
    { label: "WhatsApp", value: "Chat with us", href: whatsappLink(), Icon: WhatsAppIcon, external: true },
    { label: "Google Maps", value: "Get directions", href: mapsDirections, Icon: PinIcon, external: true },
  ];

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          eyebrow="Get in Touch"
          title={
            <>
              Visit our <em className="font-normal text-bronze">showroom</em>
            </>
          }
          text="Come see the jewellery in person, or reach out — we are just a call or a message away."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {channels.map(({ label, value, href, Icon, external }, i) => (
            <Reveal key={label} delay={i * 90}>
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                className="group flex items-center gap-5 border border-gold/40 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:border-forest hover:bg-forest sm:flex-col sm:py-9 sm:text-center"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-forest text-champagne transition-colors duration-500 group-hover:bg-champagne group-hover:text-forest">
                  <Icon className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-[0.65rem] uppercase tracking-[0.3em] text-bronze group-hover:text-gold">{label}</span>
                  <span className="mt-1.5 block font-display text-2xl text-forest group-hover:text-ivory">{value}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="flex h-full flex-col overflow-hidden border border-gold/40 bg-white">
              <img
                src={pexels(29037987, 1000)}
                alt="Gold bridal jewellery set displayed on a festive red thali"
                loading="lazy"
                className="h-56 w-full object-cover object-[center_60%] sm:h-64"
              />
              <form onSubmit={submit} className="flex flex-1 flex-col gap-4 p-6 sm:p-10">
                <h3 className="font-display text-3xl text-forest">Send an enquiry</h3>
                <label className="block">
                  <span className="sr-only">Your name</span>
                  <input className={field} placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
                </label>
                <label className="block">
                  <span className="text-[0.65rem] uppercase tracking-[0.28em] text-bronze">Interested in</span>
                  <select className={field} value={interest} onChange={(e) => setInterest(e.target.value)}>
                    {collections.map((c) => (
                      <option key={c.name}>{c.name}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="sr-only">Message</span>
                  <textarea className={`${field} resize-none`} rows={2} placeholder="Your message (optional)" value={note} onChange={(e) => setNote(e.target.value)} />
                </label>
                <button type="submit" className="btn btn-emerald mt-auto w-full">
                  <WhatsAppIcon className="h-4 w-4" />
                  Send on WhatsApp
                </button>
              </form>
            </div>
          </Reveal>

          <Reveal className="h-full" delay={120}>
            <div className="flex h-full flex-col bg-forest p-2.5">
              <div className="relative min-h-[320px] w-full flex-1 bg-sand">
                {/* Visible only if the embedded map is blocked or still loading */}
                <a
                  href={mapsDirections}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute inset-0 flex flex-col items-center justify-center gap-3 font-display text-2xl text-forest"
                >
                  <PinIcon className="h-8 w-8 text-bronze" />
                  Open in Google Maps
                </a>
                <iframe
                  title="Map showing Ambey Jwellers, Satna"
                  src={mapsEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
              <div className="px-4 py-7 text-center sm:px-8">
                <PinIcon className="mx-auto h-6 w-6 text-gold" />
                <p className="mt-3 font-display text-2xl text-ivory">
                  {business.name} ({business.owner})
                </p>
                <address className="mt-2 text-sm not-italic leading-relaxed text-ivory/70">
                  {business.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <a href={mapsDirections} target="_blank" rel="noreferrer" className="btn btn-gold mt-6 w-full sm:w-auto">
                  Get Directions
                  <ArrowIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
