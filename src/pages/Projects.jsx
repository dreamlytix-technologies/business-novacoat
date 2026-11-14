import { Link } from "react-router-dom";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionLabel from "../components/SectionLabel.jsx";
import { site } from "../data/site.js";
import Seo from "../components/Seo.jsx";

export default function Projects() {
  const whatsappHref = `https://wa.me/91${site.contact.phone}?text=${encodeURIComponent(
    "Hi Novacoat — could you share photos of recent projects?",
  )}`;

  return (
    <>
      <Seo title="Projects" description="NOVACOAT painting, waterproofing and coating projects across West Bengal. Our portfolio is coming soon; ask us for references on WhatsApp." />
      <PageHeader
        eyebrow="Projects · Coming soon"
        title="The work,"
        italic="not the brochure."
        lead={
          <>
            We're putting together a verified gallery of our recent surfaces — painting, waterproofing, designer walls, epoxy floors. Until then, message us on WhatsApp and we'll send you photos from the projects most relevant to yours.
          </>
        }
      />

      <section className="relative border-b border-gold-400/10 py-28 lg:py-36">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <SectionLabel number="01" label="Request project photos" />
              <Reveal>
                <h2 className="mt-6 max-w-2xl font-display text-4xl leading-[1.05] tracking-tight text-bone-50 md:text-5xl">
                  Want to see{" "}
                  <span className="font-display-wonk italic font-light text-gold-300">work like yours?</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-bone-100/70">
                  Tell us your surface — terrace, factory floor, hotel lobby, exterior wall — and we'll send a curated set of photos and references from past projects on WhatsApp.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-10 flex flex-wrap items-center gap-5">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-4 bg-gold-400 px-8 py-5 font-mono text-xs uppercase tracking-[0.24em] text-ink-950 transition hover:bg-gold-300"
                  >
                    <MessageCircle size={16} />
                    Request on WhatsApp{" "}
                    <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                  <Link
                    to="/services"
                    className="group inline-flex items-center gap-3 border border-gold-400/40 px-8 py-5 font-mono text-xs uppercase tracking-[0.24em] text-bone-50 transition hover:border-gold-400 hover:bg-gold-400/5"
                  >
                    Browse services{" "}
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <div className="border border-gold-400/20 bg-ink-900 p-8 lg:p-10">
                  <p className="font-mono text-[0.65rem] tracking-[0.28em] uppercase text-gold-300/80">
                    Or call us
                  </p>
                  <a
                    href={`tel:+91${site.contact.phone}`}
                    className="mt-3 block font-display text-3xl text-bone-50 hover:text-gold-300"
                  >
                    +91 {site.contact.phone}
                  </a>
                  <p className="mt-6 font-mono text-[0.65rem] tracking-[0.28em] uppercase text-gold-300/80">
                    Or email
                  </p>
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="mt-3 block font-display text-xl text-bone-50 hover:text-gold-300"
                  >
                    {site.contact.email}
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
