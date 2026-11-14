import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import Logo from "./Logo.jsx";
import { site } from "../data/site.js";
import { services } from "../data/services.js";

// Services listed in the footer (Surface Preparation & Renovation is left out on purpose).
const footerServices = services.filter((s) => s.slug !== "surface-prep-renovation");

const company = [
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/pricing", label: "Pricing" },
  { to: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-gold-400/15 bg-ink-950 text-bone-100">
      <div className="pinstripe pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-[1400px] px-6 pt-24 pb-10 lg:px-10">
        {/* Big closing line */}
        <div className="mb-20 border-b border-gold-400/15 pb-20">
          <p className="eyebrow text-gold-400/80">Begin the conversation</p>
          <h2 className="mt-6 max-w-4xl font-display text-5xl leading-[1.02] tracking-tight text-bone-50 md:text-7xl">
            Tell us about the surface. <span className="italic text-gold-300/90">We'll tell you how it should feel.</span>
          </h2>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-4 bg-gold-400 px-7 py-5 font-mono text-xs uppercase tracking-[0.24em] text-ink-950 transition hover:bg-gold-300"
            >
              Book a Free Site Visit{" "}
              <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/pricing"
              className="group inline-flex items-center gap-4 border border-gold-400/40 px-7 py-5 font-mono text-xs uppercase tracking-[0.24em] text-bone-100 transition hover:border-gold-400 hover:text-bone-50"
            >
              See Pricing{" "}
              <span aria-hidden className="text-gold-400 transition group-hover:translate-x-0.5">→</span>
            </Link>
            <a
              href={`tel:${site.contact.phone}`}
              className="group inline-flex items-center gap-4 border border-gold-400/40 px-7 py-5 font-mono text-xs uppercase tracking-[0.24em] text-bone-100 transition hover:border-gold-400 hover:text-bone-50"
            >
              <Phone size={14} className="text-gold-400" />
              Call {site.contact.phone}
            </a>
          </div>
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-bone-100/60">
              Painting, waterproofing and specialised coating solutions. {site.tagline} A {site.motto.toLowerCase()}
            </p>
            <div className="mt-8 space-y-3">
              <Row icon={<Mail size={14} />} label={site.contact.email} href={`mailto:${site.contact.email}`} />
              <Row icon={<Phone size={14} />} label={site.contact.phone} href={`tel:${site.contact.phone}`} />
              <Row icon={<MapPin size={14} />} label={`${site.location.city}, ${site.location.state}`} />
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-gold-400/80">Services</p>
            <ul className="mt-6 space-y-3">
              {footerServices.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="group inline-flex items-baseline gap-3 text-sm text-bone-100/70 transition hover:text-bone-50"
                  >
                    <span className="font-mono text-[0.6rem] text-gold-400/60">{s.number}</span>
                    <span>{s.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow text-gold-400/80">Company</p>
            <ul className="mt-6 space-y-3">
              {company.map((c) => (
                <li key={c.to}>
                  <Link to={c.to} className="text-sm text-bone-100/70 transition hover:text-bone-50">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-gold-400/80">Studio</p>
            <address className="mt-6 not-italic text-sm leading-relaxed text-bone-100/70">
              {site.founder.name}, Founder
              <br />
              Village: {site.location.village}, PO: {site.location.po}
              <br />
              {site.location.city} – {site.location.pin}
              <br />
              {site.location.state}, {site.location.country}
            </address>
            <div className="mt-6 flex gap-2">
              {site.social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="inline-flex h-9 w-9 items-center justify-center border border-gold-400/30 font-mono text-[0.6rem] tracking-wider text-bone-100/70 transition hover:border-gold-400 hover:text-gold-300"
                  aria-label={s.label}
                  target="_blank"
                  rel="noreferrer"
                >
                  {s.short}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="relative mt-16 grid gap-6 pt-8 font-body text-sm text-bone-100/45 lg:grid-cols-3 lg:items-center">
          {/* Gold hairline that fades out at both ends */}
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold-400/40 to-transparent"
          />

          <p>
            © 2026{" "}
            <span className="font-display tracking-wide text-bone-50">
              Nova<span className="text-gold-300">coat</span>
            </span>
            <span aria-hidden className="mx-2 text-gold-400/60">◆</span>
            All rights reserved.
          </p>

          <p className="font-display italic text-bone-100/40 lg:text-center">{site.motto}</p>

          <a
            href="https://dreamlytix.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="Crafted by Dreamlytix (opens in a new tab)"
            className="group inline-flex items-center gap-2.5 justify-self-start lg:justify-self-end"
          >
            <span aria-hidden className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-gold-400/70 motion-safe:animate-ping" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold-400" />
            </span>
            <span className="transition group-hover:text-bone-100/70">Crafted by</span>
            <span className="relative font-display text-base italic text-gold-300 transition group-hover:text-gold-100">
              Dreamlytix
              <span
                aria-hidden
                className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-linear-to-r from-gold-400 to-gold-100 transition-transform duration-500 group-hover:scale-x-100"
              />
            </span>
            <ArrowUpRight
              size={14}
              aria-hidden
              className="text-gold-400 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-200"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}

function Row({ icon, label, href }) {
  const inner = (
    <span className="inline-flex items-center gap-3 text-sm text-bone-100/70">
      <span className="text-gold-400">{icon}</span>
      {label}
    </span>
  );
  return href ? (
    <a href={href} className="block transition hover:text-bone-50">
      {inner}
    </a>
  ) : (
    <div>{inner}</div>
  );
}
