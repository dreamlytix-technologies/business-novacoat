import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionLabel from "../components/SectionLabel.jsx";
import { projects } from "../data/content.js";

const filters = ["All", "Commercial", "Hospitality", "Industrial", "Residential", "Institutional"];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.type === filter)),
    [filter],
  );

  return (
    <>
      <PageHeader
        eyebrow="Projects · Selected work"
        title="The work,"
        italic="not the brochure."
        lead={
          <>
            A selection of surfaces we've finished across West Bengal. Filter by sector to see the kind of work most relevant to yours — every project shipped with photos, quality reports and a written assurance.
          </>
        }
        image="https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=2096&auto=format&fit=crop"
      />

      <section className="py-20">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionLabel number="01" label="Filter" />
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`border px-4 py-2 font-mono text-[0.65rem] tracking-[0.24em] uppercase transition ${
                    filter === f
                      ? "border-gold-400 bg-gold-400 text-ink-950"
                      : "border-gold-400/30 text-bone-100/70 hover:border-gold-400 hover:text-bone-50"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => (
              <Reveal key={p.title} delay={(i % 6) * 0.05}>
                <article className="group relative aspect-[4/5] overflow-hidden border border-gold-400/20">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
                  <div className="absolute right-4 top-4 inline-flex items-center gap-2 border border-gold-400/40 bg-ink-950/70 px-3 py-1.5 font-mono text-[0.6rem] tracking-widest uppercase text-gold-300">
                    {p.type}
                  </div>
                  <div className="absolute inset-x-6 bottom-6">
                    <p className="font-mono text-[0.65rem] tracking-widest uppercase text-bone-100/70">
                      {p.location} · {p.year}
                    </p>
                    <p className="mt-2 font-display text-xl leading-tight text-bone-50">{p.title}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="mt-16 text-center font-display text-2xl italic text-bone-100/60">
              No projects in this category — yet. We're always adding.
            </p>
          )}
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-gold-400/10 py-28 lg:py-36">
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/40" />
        </div>
        <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionLabel number="02" label="Yours next?" />
          <Reveal>
            <h2 className="mt-6 max-w-5xl font-display text-4xl leading-[1.05] tracking-tight text-bone-50 md:text-6xl lg:text-7xl">
              Add your project to{" "}
              <span className="font-display-wonk italic font-light text-gold-300">the gallery.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-4 bg-gold-400 px-8 py-5 font-mono text-xs uppercase tracking-[0.24em] text-ink-950 transition hover:bg-gold-300"
              >
                Start the conversation
                <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/services"
                className="group inline-flex items-center gap-3 border border-gold-400/40 px-8 py-5 font-mono text-xs uppercase tracking-[0.24em] text-bone-50 transition hover:border-gold-400 hover:bg-gold-400/5"
              >
                Browse services
                <span aria-hidden>→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
