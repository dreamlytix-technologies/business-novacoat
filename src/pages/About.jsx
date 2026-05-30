import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionLabel from "../components/SectionLabel.jsx";
import { milestones, stats } from "../data/content.js";
import { site } from "../data/site.js";

const team = [
  {
    name: site.founder.name,
    role: site.founder.role,
    bio: "Walked his first scaffolding at sixteen. Built Novacoat from a single-truck crew into a multi-state coatings practice — and still inspects every premium project himself.",
    image: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?q=80&w=2070&auto=format&fit=crop",
    initials: "AD",
  },
  {
    name: site.associate.name,
    role: site.associate.role,
    bio: "Runs site coordination, daily quality checks and client walk-throughs across our active projects in West Bengal.",
    image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=2070&auto=format&fit=crop",
    initials: "PD",
  },
  {
    name: "Foreman Cell",
    role: "Six trained crew leads",
    bio: "Each crew lead has 8+ years on PU, epoxy and decorative wall systems. They own surface preparation, daily quality and end-of-day cleanup.",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=2071&auto=format&fit=crop",
    initials: "FC",
  },
];

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About · 2018 — Today"
        title="Builders of"
        italic="finish."
        lead={
          <>
            We started Novacoat to bring discipline back into the painting trade. Premium materials, trained crews, written quotes, written assurances — applied to every kind of surface a business or home will ever need.
          </>
        }
        image="https://images.unsplash.com/photo-1604754742629-3e5728249d73?q=80&w=2070&auto=format&fit=crop"
      />

      {/* Mission */}
      <section className="border-b border-gold-400/10 py-28 lg:py-36">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionLabel number="01" label="Mission" />
            </div>
            <div className="lg:col-span-8">
              <Reveal>
                <p className="font-display text-3xl leading-[1.25] text-bone-50 md:text-[2.4rem]">
                  To deliver the kind of finish that{" "}
                  <span className="font-display-wonk italic font-light text-gold-300">outlasts the project</span> — every brush stroke, every seal, every joint inspected against the standard we'd want for our own homes.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-10 max-w-3xl text-base leading-relaxed text-bone-100/70">
                  Novacoat operates out of Murshidabad, West Bengal and serves clients across India. We focus on seven coating disciplines — painting, waterproofing, designer walls, wood & metal finishes, epoxy & specialised coatings, plus dedicated interior and exterior systems. Every project comes with on-site supervision by the founder or a senior foreman, written quotations, premium-brand materials and a {site.motto.toLowerCase()} promise we sign personally.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-gold-400/10 bg-ink-900 py-20">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-y-12 px-6 lg:grid-cols-4 lg:px-10">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="border-l border-gold-400/30 pl-6">
                <p className="marker-num text-5xl text-bone-50 md:text-6xl">{s.number}</p>
                <p className="mt-3 font-mono text-[0.7rem] tracking-[0.28em] uppercase text-bone-100/60">
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Milestones */}
      <section className="border-b border-gold-400/10 py-28 lg:py-36">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionLabel number="02" label="The Journey" />
          <Reveal>
            <h2 className="mt-6 max-w-3xl font-display text-4xl leading-[1.05] tracking-tight text-bone-50 md:text-6xl">
              Eight years of{" "}
              <span className="font-display-wonk italic font-light text-gold-300">layering up.</span>
            </h2>
          </Reveal>

          <div className="mt-16 border-t border-gold-400/20">
            {milestones.map((m, i) => (
              <Reveal key={m.year} delay={i * 0.06}>
                <div className="grid grid-cols-12 gap-6 border-b border-gold-400/15 py-8 lg:py-12">
                  <span className="col-span-3 marker-num text-4xl text-gold-300 md:text-5xl lg:col-span-2">
                    {m.year}
                  </span>
                  <p className="col-span-9 max-w-3xl text-lg leading-relaxed text-bone-100/80 md:text-xl lg:col-span-10">
                    {m.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="border-b border-gold-400/10 bg-ink-900 py-28 lg:py-36">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionLabel number="03" label="The People" />
          <Reveal>
            <h2 className="mt-6 max-w-3xl font-display text-4xl leading-[1.05] tracking-tight text-bone-50 md:text-6xl">
              Hands you can{" "}
              <span className="font-display-wonk italic font-light text-gold-300">name.</span>
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-px overflow-hidden border border-gold-400/20 bg-gold-400/15 md:grid-cols-3">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.1} className="bg-ink-900">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img src={m.image} alt={m.name} loading="lazy" className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
                  <span className="absolute right-4 top-4 inline-flex h-12 w-12 items-center justify-center border border-gold-400/40 bg-ink-950/60 font-mono text-[0.6rem] tracking-widest text-gold-300">
                    {m.initials}
                  </span>
                </div>
                <div className="p-8">
                  <p className="font-display text-2xl text-bone-50">{m.name}</p>
                  <p className="mt-1 font-mono text-[0.7rem] tracking-[0.24em] uppercase text-gold-300">
                    {m.role}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-bone-100/60">{m.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Big quote + CTA */}
      <section className="relative overflow-hidden py-32 lg:py-44">
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/80 to-ink-950/30" />
        </div>
        <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionLabel number="04" label="What we stand for" />
          <Reveal>
            <p className="mt-8 max-w-5xl font-display text-3xl leading-[1.2] text-bone-50 md:text-5xl">
              <span className="font-display-wonk italic font-light text-gold-300">
                "We took eight years to make sure
              </span>{" "}
              every name on this team could finish a wall the way I'd want it finished in my own home. The day that stops being true is the day we stop coating."
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 font-mono text-[0.7rem] tracking-[0.28em] uppercase text-bone-100/60">
              — {site.founder.name}, {site.founder.role}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-16 flex flex-wrap items-center gap-5">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-4 bg-gold-400 px-8 py-5 font-mono text-xs uppercase tracking-[0.24em] text-ink-950 transition hover:bg-gold-300"
              >
                Talk to the founder
                <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/projects"
                className="group inline-flex items-center gap-3 border border-gold-400/40 px-8 py-5 font-mono text-xs uppercase tracking-[0.24em] text-bone-50 transition hover:border-gold-400 hover:bg-gold-400/5"
              >
                See our work
                <span aria-hidden>→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
