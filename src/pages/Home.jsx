import { Link } from "react-router-dom";
import { ArrowUpRight, ShieldCheck, Sparkles, Droplets, Hammer } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import SectionLabel from "../components/SectionLabel.jsx";
import { services } from "../data/services.js";
import { surfaces, process, valuePromises, stats, testimonials } from "../data/content.js";
import { site } from "../data/site.js";

export default function Home() {
  return (
    <>
      <Hero />
      <TickerStrip />
      <ManifestoSection />
      <ServicesIndex />
      <ValueGrid />
      <ProcessSection />
      <SurfacesShowcase />
      <StatsBand />
      <FounderQuote />
      <TestimonialsSection />
    </>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-ink-950 pt-32 pb-20 lg:pt-40">
      {/* Background image */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/40" />
        <div className="pinstripe absolute inset-0 opacity-20" />
      </div>

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-12 gap-6 px-6 lg:px-10">
        {/* Main headline */}
        <div className="col-span-12 lg:col-span-9">
          <h1 className="font-display text-[3.2rem] font-light leading-[0.95] tracking-[-0.02em] text-bone-50 sm:text-[4.5rem] md:text-[6rem] lg:text-[8rem] mt-12">
            <Reveal as="span" duration={1.1} delay={0.15} className="block">
              Premium <span className="font-display-wonk italic font-light text-gold-300">finish.</span>
            </Reveal>
            <Reveal as="span" duration={1.1} delay={0.3} className="block">
              Lasting
            </Reveal>
            <Reveal as="span" duration={1.1} delay={0.45} className="block">
              <span className="font-display-wonk italic font-light text-gold-300">impression.</span>
            </Reveal>
          </h1>
        </div>

        {/* Sidebar — services teaser */}
        <Reveal delay={0.7} className="col-span-12 lg:col-span-3 lg:pt-32">
          <div className="border-l border-gold-400/30 pl-6">
            <p className="font-mono text-[0.65rem] tracking-[0.28em] uppercase text-gold-400/80">
              Seven service lines
            </p>
            <p className="mt-4 max-w-xs text-base leading-relaxed text-bone-100/70">
              End-to-end painting, waterproofing & specialised coatings — for homes, businesses and infrastructure that has to last.
            </p>
            <Link
              to="/services"
              className="link-gold mt-6 inline-flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.28em] text-bone-50"
            >
              Browse the catalogue
              <span aria-hidden>→</span>
            </Link>
          </div>
        </Reveal>

        {/* CTAs and trust */}
        <Reveal delay={0.85} className="col-span-12 mt-16 lg:mt-24">
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-4 bg-gold-400 px-8 py-5 font-mono text-xs uppercase tracking-[0.24em] text-ink-950 transition hover:bg-gold-300"
            >
              Book a free site visit
              <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/services"
              className="group inline-flex items-center gap-3 border border-gold-400/40 px-8 py-5 font-mono text-xs uppercase tracking-[0.24em] text-bone-50 transition hover:border-gold-400 hover:bg-gold-400/5"
            >
              See our services
              <span aria-hidden>→</span>
            </Link>
            <span className="ml-2 font-mono text-[0.7rem] tracking-[0.24em] text-bone-100/40 uppercase">
              Or call · {site.contact.phone}
            </span>
          </div>
        </Reveal>
      </div>

      {/* Scroll indicator */}
      <div className="pointer-events-none absolute bottom-8 right-6 hidden flex-col items-center gap-3 lg:flex lg:right-10">
        <span className="font-mono text-[0.6rem] tracking-[0.32em] uppercase text-bone-100/40 [writing-mode:vertical-rl] rotate-180">
          Scroll
        </span>
        <span className="scroll-pulse block h-12 w-px bg-gold-400/60" />
      </div>
    </section>
  );
}

function TickerStrip() {
  const items = [
    "Asian Paints",
    "Birla Opus",
    "Berger",
    "Nerolac",
    "Premium · Finish · Lasting",
    "Waterproofing · Wall · Wood · Metal · Epoxy",
    "Pan-India · Service",
    "We Coat · You Trust",
  ];
  return (
    <div className="overflow-hidden border-y border-gold-400/15 bg-ink-900">
      <div className="flex marquee-track whitespace-nowrap py-4">
        {[...items, ...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-12 px-6 font-mono text-[0.7rem] tracking-[0.32em] uppercase text-bone-100/60">
            <span className="text-gold-400/70">✦</span>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function ManifestoSection() {
  return (
    <section className="relative border-b border-gold-400/10 py-32 lg:py-44">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel number="00" label="Manifesto" />
          </div>
          <div className="lg:col-span-9">
            <Reveal>
              <p className="font-display text-[1.6rem] leading-[1.3] text-bone-50 md:text-[2.4rem] lg:text-[2.8rem]">
                A coat of paint is the first thing a guest, a customer, a tenant or an inspector sees.{" "}
                <span className="font-display-wonk italic font-light text-gold-300">We treat it that way.</span>
                {" "}From a single bathroom waterproofing to a 40,000&nbsp;sq&nbsp;ft warehouse epoxy floor — same crew, same standard, same signature at handover.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {[
                { icon: <Sparkles size={20} />, k: "Premium materials", v: "Asian Paints · Berger · Birla Opus · Nerolac" },
                { icon: <ShieldCheck size={20} />, k: "Long-lasting protection", v: "Written assurance on every project" },
                { icon: <Hammer size={20} />, k: "Trained crew", v: "In-house craftsmen, no sub-contracted shortcuts" },
              ].map((m, i) => (
                <Reveal key={m.k} delay={0.1 + i * 0.1}>
                  <div className="border-t border-gold-400/30 pt-6">
                    <span className="text-gold-400">{m.icon}</span>
                    <p className="mt-4 font-display text-lg text-bone-50">{m.k}</p>
                    <p className="mt-2 text-sm text-bone-100/60">{m.v}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesIndex() {
  return (
    <section id="services" className="relative border-b border-gold-400/10 py-28 lg:py-36">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel number="01" label="Service Index" />
            <Reveal>
              <h2 className="mt-6 max-w-3xl font-display text-4xl leading-[1.05] tracking-tight text-bone-50 md:text-6xl">
                Seven coats, one signature.{" "}
                <span className="font-display-wonk italic font-light text-gold-300">Pick a surface.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Link
              to="/services"
              className="link-gold inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.28em] text-bone-50"
            >
              All services
              <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>

        <div className="mt-16 border-t border-gold-400/20">
          {services.map((s, i) => (
            <ServiceRow key={s.slug} service={s} delay={i * 0.05} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceRow({ service, delay }) {
  return (
    <Reveal delay={delay}>
      <Link
        to={`/services/${service.slug}`}
        className="group relative grid grid-cols-12 items-center gap-4 border-b border-gold-400/20 py-8 transition lg:py-12"
      >
        <span className="col-span-2 font-mono text-xs tracking-[0.28em] text-gold-400/80 lg:col-span-1">
          {service.number}
        </span>
        <h3 className="col-span-10 font-display text-[1.7rem] leading-[1.05] tracking-tight text-bone-50 transition group-hover:text-gold-300 sm:text-3xl lg:col-span-5 lg:text-[2.5rem]">
          {service.title}
        </h3>
        <p className="col-span-12 hidden text-sm leading-relaxed text-bone-100/60 lg:col-span-4 lg:block">
          {service.short}
        </p>
        <div className="col-span-12 flex items-center justify-end gap-4 lg:col-span-2">
          <span className="hidden font-mono text-[0.7rem] tracking-[0.24em] uppercase text-bone-100/40 lg:inline">
            View
          </span>
          <span className="inline-flex h-12 w-12 items-center justify-center border border-gold-400/30 transition group-hover:border-gold-400 group-hover:bg-gold-400 group-hover:text-ink-950">
            <ArrowUpRight size={18} />
          </span>
        </div>
        {/* Reveal image on hover, desktop */}
        <span className="pointer-events-none absolute right-32 top-1/2 hidden h-32 w-48 -translate-y-1/2 overflow-hidden border border-gold-400/30 opacity-0 transition-all duration-500 group-hover:opacity-100 lg:block">
          <img src={service.hero} alt="" className="h-full w-full object-cover" loading="lazy" />
        </span>
      </Link>
    </Reveal>
  );
}

function ValueGrid() {
  return (
    <section className="relative border-b border-gold-400/10 bg-ink-900 py-28 lg:py-36">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel number="02" label="Our Promise" />
            <Reveal>
              <h2 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-bone-50 md:text-5xl">
                Quality you can trust.{" "}
                <span className="font-display-wonk italic font-light text-gold-300">Solutions that last.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-base leading-relaxed text-bone-100/60">
                Every Novacoat project is held to four commitments — the values that govern the quote, the crew on site, and the day we hand over the keys.
              </p>
            </Reveal>
          </div>
          <div className="grid gap-px bg-gold-400/15 lg:col-span-8 lg:grid-cols-2">
            {valuePromises.map((v, i) => (
              <Reveal key={v.label} delay={i * 0.08} className="bg-ink-900 p-8 lg:p-10">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[0.7rem] tracking-[0.28em] text-gold-400/80">
                    0{i + 1}
                  </span>
                  <span className="h-px flex-1 bg-gold-400/30" />
                </div>
                <p className="mt-6 font-display text-xl text-bone-50">{v.label}</p>
                <p className="mt-3 text-sm leading-relaxed text-bone-100/60">{v.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="relative border-b border-gold-400/10 py-28 lg:py-36">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel number="03" label="How We Work" />
            <Reveal>
              <h2 className="mt-6 max-w-3xl font-display text-4xl leading-[1.05] tracking-tight text-bone-50 md:text-6xl">
                Six steps from{" "}
                <span className="font-display-wonk italic font-light text-gold-300">first walk-through</span> to final coat.
              </h2>
            </Reveal>
          </div>
        </div>
        <div className="mt-16 grid gap-px overflow-hidden border border-gold-400/20 bg-gold-400/15 sm:grid-cols-2 lg:grid-cols-3">
          {process.map((p) => (
            <Reveal key={p.step} className="group relative bg-ink-950 p-8 lg:p-10">
              <span className="marker-num text-7xl text-gold-300/30">{p.step}</span>
              <p className="mt-6 font-display text-2xl text-bone-50">{p.title}</p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-bone-100/60">{p.desc}</p>
              <span className="absolute right-6 top-6 inline-flex h-2 w-2 rounded-full bg-gold-400/0 transition group-hover:bg-gold-400" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SurfacesShowcase() {
  return (
    <section className="relative overflow-hidden border-b border-gold-400/10 bg-ink-900 py-28 lg:py-36">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel number="04" label="Surfaces We Serve" />
            <Reveal>
              <h2 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-bone-50 md:text-5xl">
                Built for every kind of{" "}
                <span className="font-display-wonk italic font-light text-gold-300">space.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-base leading-relaxed text-bone-100/60">
                From boutique residences to multi-acre manufacturing plants — the surface dictates the system. We've matched ours to most of them.
              </p>
            </Reveal>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-8">
            {surfaces.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06}>
                <div className="group relative aspect-[4/5] overflow-hidden border border-gold-400/20">
                  <img
                    src={s.image}
                    alt={s.label}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between">
                    <span className="font-display text-lg text-bone-50">{s.label}</span>
                    <span className="font-mono text-[0.6rem] tracking-[0.24em] text-gold-300">
                      0{i + 1}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsBand() {
  return (
    <section className="relative overflow-hidden border-b border-gold-400/10 bg-ink-950 py-20 lg:py-24">
      <div className="pinstripe absolute inset-0 opacity-30" />
      <div className="relative mx-auto grid max-w-[1400px] grid-cols-2 gap-y-12 px-6 lg:grid-cols-4 lg:px-10">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="border-l border-gold-400/30 pl-6">
              <p className="marker-num text-5xl text-bone-50 md:text-7xl">{s.number}</p>
              <p className="mt-3 font-mono text-[0.7rem] tracking-[0.28em] uppercase text-bone-100/60">
                {s.label}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function FounderQuote() {
  return (
    <section className="relative border-b border-gold-400/10 py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-4">
            <div className="relative mx-auto aspect-[4/5] max-w-sm overflow-hidden border border-gold-400/20 lg:max-w-none">
              <img
                src="https://images.unsplash.com/photo-1607400201889-565b1ee75f8e?q=80&w=1600&auto=format&fit=crop"
                alt="Crew on site"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent" />
              <div className="absolute inset-x-5 bottom-5">
                <p className="eyebrow text-gold-400/90">Murshidabad, 2025</p>
                <p className="mt-1.5 font-display text-base text-bone-50">Quality walk-through</p>
              </div>
            </div>
          </Reveal>
          <div className="lg:col-span-8">
            <SectionLabel number="05" label="From the Founder" />
            <Reveal>
              <blockquote className="mt-6 font-display text-xl leading-[1.35] tracking-tight text-bone-50 md:text-2xl lg:text-[1.75rem]">
                <span className="text-gold-300/80">"</span>
                People remember how a finish made them feel — the warmth of polished wood, the calm of a clean wall, the relief of a roof that finally doesn't leak.{" "}
                <span className="font-display-wonk italic font-light text-gold-300">
                  Our job is to make sure that feeling lasts.
                </span>
                <span className="text-gold-300/80">"</span>
              </blockquote>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 flex items-center gap-4">
                <span className="h-px w-10 bg-gold-400" />
                <div>
                  <p className="font-display text-base text-bone-50">{site.founder.name}</p>
                  <p className="font-mono text-[0.65rem] tracking-[0.24em] uppercase text-bone-100/50">
                    {site.founder.role}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="relative border-b border-gold-400/10 bg-ink-900 py-28 lg:py-36">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel number="06" label="In Their Words" />
            <Reveal>
              <h2 className="mt-6 max-w-3xl font-display text-4xl leading-[1.05] tracking-tight text-bone-50 md:text-6xl">
                What clients{" "}
                <span className="font-display-wonk italic font-light text-gold-300">say after</span> the handover.
              </h2>
            </Reveal>
          </div>
        </div>
        <div className="mt-16 grid gap-px border border-gold-400/20 bg-gold-400/15 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 0.08} className="bg-ink-900 p-8 lg:p-10">
              <Droplets size={20} className="text-gold-400" />
              <p className="mt-6 text-base leading-relaxed text-bone-50">"{t.quote}"</p>
              <div className="mt-8 border-t border-gold-400/20 pt-5">
                <p className="font-display text-base text-bone-50">{t.author}</p>
                <p className="font-mono text-[0.65rem] tracking-[0.24em] uppercase text-bone-100/50">
                  {t.org}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

