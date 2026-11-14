import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionLabel from "../components/SectionLabel.jsx";
import { services } from "../data/services.js";
import Seo from "../components/Seo.jsx";

const tierLabels = ["Basic", "Standard", "Premium", "Luxury"];

export default function Pricing() {
  return (
    <>
      <Seo title="Pricing" description="Transparent painting and waterproofing pricing in four tiers. See what each package includes, then book a free site visit for an exact quote." />
      <PageHeader
        eyebrow="Pricing · Transparent"
        title="Four tiers."
        italic="Seven services."
        lead={
          <>
            Every Novacoat service is priced across four tiers — from cost-effective standard finishes to designer luxury systems. Final quotes depend on area, surface condition, height and material selection.
          </>
        }
        image="https://images.unsplash.com/photo-1604754742629-3e5728249d73?q=60&w=1600&auto=format&fit=crop"
      />

      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionLabel number="01" label="Rate Card" />
          <Reveal>
            <h2 className="mt-6 max-w-3xl font-display text-4xl leading-[1.05] tracking-tight text-bone-50 md:text-6xl">
              All rates,{" "}
              <span className="font-display-wonk italic font-light text-gold-300">on one page.</span>
            </h2>
          </Reveal>

          {/* Desktop table */}
          <div className="mt-14 hidden lg:block">
            <div className="border border-gold-400/20">
              <div className="grid grid-cols-12 border-b border-gold-400/30 bg-ink-900 px-6 py-5 font-mono text-[0.65rem] tracking-[0.28em] uppercase text-bone-100/60">
                <div className="col-span-4">Service</div>
                {tierLabels.map((t) => (
                  <div key={t} className="col-span-2 text-gold-300">{t}</div>
                ))}
              </div>
              {services.map((s, i) => (
                <Reveal key={s.slug} delay={i * 0.04}>
                  <div className="group grid grid-cols-12 items-center border-b border-gold-400/15 px-6 py-7 transition hover:bg-ink-900/60">
                    <div className="col-span-4 flex items-center gap-5">
                      <span className="font-mono text-xs tracking-[0.24em] text-gold-400/80">{s.number}</span>
                      <div>
                        <p className="font-display text-xl text-bone-50 transition group-hover:text-gold-300">
                          {s.title}
                        </p>
                        <p className="mt-1 font-mono text-[0.65rem] tracking-widest uppercase text-bone-100/40">
                          {s.unit}
                        </p>
                      </div>
                    </div>
                    {s.pricing.map((p) => (
                      <div key={p.tier} className="col-span-2">
                        <p className="font-mono text-base text-bone-50">{p.range}</p>
                        <p className="mt-1 text-xs text-bone-100/50">{p.note}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Mobile cards */}
          <div className="mt-14 space-y-8 lg:hidden">
            {services.map((s) => (
              <Reveal key={s.slug}>
                <div className="border border-gold-400/20 bg-ink-900 p-6">
                  <div className="flex items-center justify-between">
                    <p className="font-display text-2xl text-bone-50">{s.title}</p>
                    <span className="font-mono text-[0.65rem] tracking-widest text-gold-400/80">
                      {s.number}
                    </span>
                  </div>
                  <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-widest text-bone-100/40">
                    {s.unit}
                  </p>
                  <div className="mt-5 space-y-3">
                    {s.pricing.map((p, j) => (
                      <div key={p.tier} className="flex items-center justify-between border-t border-gold-400/15 pt-3">
                        <p className="font-mono text-[0.7rem] uppercase tracking-widest text-bone-100/50">
                          {tierLabels[j]}
                        </p>
                        <p className="font-mono text-sm text-gold-300">{p.range}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-10 max-w-3xl text-xs text-bone-100/50">
            * Rates indicative, in INR per square foot. Final quotation depends on area, surface condition, height, design intent and material selection. A free site visit converts these ranges into a written, fixed estimate.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="border-y border-gold-400/10 bg-ink-900 py-20">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-8">
            <p className="eyebrow text-gold-400/80">Ready for a real number?</p>
            <p className="mt-4 font-display text-3xl text-bone-50 md:text-4xl">
              A free site visit{" "}
              <span className="font-display-wonk italic font-light text-gold-300">turns this rate-card</span> into a fixed quote.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-4 bg-gold-400 px-8 py-5 font-mono text-xs uppercase tracking-[0.24em] text-ink-950 transition hover:bg-gold-300"
            >
              Book the visit{" "}
              <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
