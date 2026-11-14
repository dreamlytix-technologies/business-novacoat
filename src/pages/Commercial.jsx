import { Link } from "react-router-dom";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionLabel from "../components/SectionLabel.jsx";
import { commercial } from "../data/commercial.js";
import Seo from "../components/Seo.jsx";

export default function Commercial() {
  return (
    <>
      <Seo title="Commercial Painting & Coatings" description="Professional painting, waterproofing and industrial coatings for offices, factories, institutions and builders. B2B and tender-ready solutions from NOVACOAT." />
      <PageHeader
        eyebrow="Commercial · B2B Solutions"
        title="Professional finishes."
        italic="Powerful spaces."
        lead={<>{commercial.lead}</>}
        image={commercial.hero}
      />

      {/* Pillars */}
      <section className="border-b border-gold-400/10 bg-ink-900 py-16">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-8 px-6 md:grid-cols-4 lg:px-10">
          {commercial.pillars.map((p, i) => (
            <Reveal key={p.label} delay={i * 0.06}>
              <div className="border-l border-gold-400/30 pl-5">
                <p className="font-mono text-[0.7rem] tracking-[0.28em] uppercase text-gold-300">
                  0{i + 1}
                </p>
                <p className="mt-3 font-display text-lg text-bone-50">{p.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Service bundles */}
      <section className="border-b border-gold-400/10 py-28 lg:py-36">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionLabel number="01" label="Our Commercial Services" />
          <Reveal>
            <h2 className="mt-6 max-w-3xl font-display text-4xl leading-[1.05] tracking-tight text-bone-50 md:text-6xl">
              End-to-end programmes for{" "}
              <span className="font-display-wonk italic font-light text-gold-300">every commercial need.</span>
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-px border border-gold-400/20 bg-gold-400/15 md:grid-cols-2">
            {commercial.bundles.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.06} className="bg-ink-900 p-8 lg:p-10">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="marker-num text-5xl text-gold-300/40">{b.number}</p>
                  <p className="font-mono text-xs tracking-[0.22em] uppercase text-gold-300">{b.range}</p>
                </div>
                <p className="mt-4 font-display text-2xl text-bone-50">{b.title}</p>
                <ul className="mt-6 space-y-3">
                  {b.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-sm leading-relaxed text-bone-100/70">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-gold-400" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="border-b border-gold-400/10 bg-ink-900 py-28 lg:py-36">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionLabel number="02" label="Industries we serve" />
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-5">
            {commercial.industries.map((ind, i) => (
              <Reveal key={ind.label} delay={i * 0.05}>
                <div className="border border-gold-400/20 bg-ink-950 p-6 text-center">
                  <p className="font-mono text-[0.62rem] tracking-[0.28em] uppercase text-gold-300/80">
                    0{i + 1}
                  </p>
                  <p className="mt-3 font-display text-lg text-bone-50">{ind.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose + Pricing */}
      <section className="border-b border-gold-400/10 py-28 lg:py-36">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionLabel number="03" label="Why Choose Novacoat" />
              <ul className="mt-10 space-y-4">
                {commercial.whyChoose.map((w) => (
                  <li key={w} className="flex items-start gap-3 text-base leading-relaxed text-bone-100/80">
                    <CheckCircle2 size={18} className="mt-1 shrink-0 text-gold-400" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <SectionLabel number="04" label="Affordable Price Range" />
              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {commercial.pricing.map((p) => (
                  <div key={p.tier} className="border border-gold-400/20 bg-ink-900 p-6">
                    <p className="font-mono text-[0.65rem] tracking-[0.28em] uppercase text-gold-300">{p.tier}</p>
                    <p className="mt-3 font-display text-2xl text-bone-50">{p.range}</p>
                    <p className="mt-1 font-mono text-[0.65rem] tracking-[0.22em] uppercase text-bone-100/55">/ sq ft</p>
                    <p className="mt-4 text-sm leading-relaxed text-bone-100/65">{p.note}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-xs italic text-bone-100/50">
                *Rates may vary depending on area, surface condition, height, design & material selection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-28 lg:py-36">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionLabel number="05" label="Get a free site visit" />
          <Reveal>
            <h2 className="mt-6 max-w-4xl font-display text-4xl leading-[1.05] tracking-tight text-bone-50 md:text-6xl">
              Free consultation.{" "}
              <span className="font-display-wonk italic font-light text-gold-300">Custom quotation.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-4 bg-gold-400 px-8 py-5 font-mono text-xs uppercase tracking-[0.24em] text-ink-950 transition hover:bg-gold-300"
              >
                Request a site visit{" "}
                <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/services"
                className="group inline-flex items-center gap-3 border border-gold-400/40 px-8 py-5 font-mono text-xs uppercase tracking-[0.24em] text-bone-50 transition hover:border-gold-400 hover:bg-gold-400/5"
              >
                See all services{" "}
                <span aria-hidden>→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
