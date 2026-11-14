import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionLabel from "../components/SectionLabel.jsx";
import { services } from "../data/services.js";
import Seo from "../components/Seo.jsx";

export default function Services() {
  return (
    <>
      <Seo title="Painting & Waterproofing Services" description="Seven service lines: interior and exterior painting, waterproofing, luxury wall finishes, wood and metal finishes, specialised coatings and surface renovation." />
      <PageHeader
        eyebrow="Services · 07 disciplines"
        title="A catalogue,"
        italic="not a menu."
        lead={
          <>
            Seven service lines, four pricing tiers per service, one standard of execution. Pick the surface — we'll specify the system, the materials and the day we sign it off.
          </>
        }
        image="https://images.unsplash.com/photo-1503594384566-461fe158e797?q=60&w=1600&auto=format&fit=crop"
      />

      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionLabel number="01" label="Choose a service" />

          <div className="mt-12 grid gap-px border border-gold-400/20 bg-gold-400/15 lg:grid-cols-2">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.06}>
                <Link
                  to={`/services/${s.slug}`}
                  className="group relative block h-full bg-ink-950 p-8 transition lg:p-10"
                >
                  <div className="flex items-start justify-between">
                    <span className="marker-num text-5xl text-gold-300/40 lg:text-7xl">{s.number}</span>
                    <span className="inline-flex h-12 w-12 items-center justify-center border border-gold-400/30 transition group-hover:border-gold-400 group-hover:bg-gold-400 group-hover:text-ink-950">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                  <h3 className="mt-12 font-display text-3xl leading-[1.05] tracking-tight text-bone-50 transition group-hover:text-gold-300 md:text-4xl">
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-bone-100/60">{s.summary}</p>

                  <div className="mt-8 flex items-center justify-between border-t border-gold-400/15 pt-6">
                    <span className="font-mono text-[0.7rem] tracking-[0.24em] uppercase text-bone-100/40">
                      From
                    </span>
                    <span className="font-mono text-base text-gold-300">
                      {s.pricing[0].range} <span className="text-bone-100/40">{s.unit}</span>
                    </span>
                  </div>

                  {/* Hover image preview */}
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left bg-gold-400 opacity-0 transition group-hover:scale-x-100 group-hover:opacity-100 scale-x-0" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-gold-400/10 bg-ink-900 py-20">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-8">
            <p className="eyebrow text-gold-400/80">Not sure which service?</p>
            <p className="mt-4 font-display text-3xl text-bone-50 md:text-4xl">
              Tell us about the surface.{" "}
              <span className="font-display-wonk italic font-light text-gold-300">
                We'll specify the system.
              </span>
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-4 bg-gold-400 px-8 py-5 font-mono text-xs uppercase tracking-[0.24em] text-ink-950 transition hover:bg-gold-300"
            >
              Free Consultation{" "}
              <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
