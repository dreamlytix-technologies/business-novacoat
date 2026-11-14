import { useParams, Navigate, Link } from "react-router-dom";
import { ArrowUpRight, CheckCircle2, Phone } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import SectionLabel from "../components/SectionLabel.jsx";
import { getService, services } from "../data/services.js";
import { site } from "../data/site.js";
import Seo, { SITE_URL } from "../components/Seo.jsx";

// Trim to ~155 chars on a word boundary for the meta description.
function metaDescription(text, max = 155) {
  if (text.length <= max) return text;
  return text.slice(0, text.lastIndexOf(" ", max - 1)).replace(/[\s,;:—–-]+$/, "") + "…";
}

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);
  if (!service) return <Navigate to="/services" replace />;

  const idx = services.findIndex((s) => s.slug === slug);
  const next = services[(idx + 1) % services.length];
  const url = `${SITE_URL}/services/${service.slug}`;

  return (
    <>
      <Seo
        title={`${service.title} in Murshidabad`}
        description={metaDescription(service.summary)}
        image={service.hero}
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: service.title,
              description: service.summary,
              url,
              provider: { "@id": `${SITE_URL}/#business` },
              areaServed: { "@type": "State", name: "West Bengal" },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
                { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
                { "@type": "ListItem", position: 3, name: service.title, item: url },
              ],
            },
          ],
        }}
      />
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-gold-400/15 bg-ink-950 pt-40 pb-24 lg:pt-48">
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-35"
            style={{ backgroundImage: `url(${service.hero})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-ink-950 via-ink-950/85 to-ink-950/40" />
          <div className="pinstripe absolute inset-0 opacity-30" />
        </div>

        <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="font-mono text-[0.7rem] tracking-[0.32em] text-gold-400/80 uppercase">
                  Service · {service.number}
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="mt-6 font-display text-[2.8rem] leading-[1.02] tracking-tight text-bone-50 md:text-[4.4rem] lg:text-[5.4rem]">
                  {service.title}
                </h1>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-2xl font-display text-xl italic font-light text-gold-300 md:text-2xl">
                  {service.promise}
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.3} className="lg:col-span-4">
              <div className="border-l border-gold-400/30 pl-6 text-base leading-relaxed text-bone-100/70">
                {service.summary}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Applications + Inclusions */}
      <section className="border-b border-gold-400/10 py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-16 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-6">
            <SectionLabel number="01" label="Perfect For" />
            <Reveal>
              <h2 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-bone-50 md:text-5xl">
                Where we{" "}
                <span className="font-display-wonk italic font-light text-gold-300">apply</span> it.
              </h2>
            </Reveal>
            <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {service.applications.map((a, i) => (
                <Reveal key={a} delay={i * 0.04}>
                  <li className="group flex items-start gap-4 border-t border-gold-400/15 py-4">
                    <span className="font-mono text-[0.65rem] tracking-widest text-gold-400/70 mt-1">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-base text-bone-100 transition group-hover:text-gold-200">{a}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <SectionLabel number="02" label="What's Included" />
            <Reveal>
              <h2 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-bone-50 md:text-5xl">
                The system{" "}
                <span className="font-display-wonk italic font-light text-gold-300">we deliver.</span>
              </h2>
            </Reveal>
            <ul className="mt-10 space-y-4">
              {service.inclusions.map((inc, i) => (
                <Reveal key={inc} delay={i * 0.04}>
                  <li className="flex items-start gap-4 border-t border-gold-400/15 py-4">
                    <CheckCircle2 className="mt-0.5 text-gold-400" size={18} />
                    <span className="text-base text-bone-100">{inc}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="border-b border-gold-400/10 bg-ink-900 py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <SectionLabel number="03" label="Pricing" />
              <Reveal>
                <h2 className="mt-6 max-w-3xl font-display text-4xl leading-[1.05] tracking-tight text-bone-50 md:text-6xl">
                  Four tiers.{" "}
                  <span className="font-display-wonk italic font-light text-gold-300">Transparent rates.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <p className="max-w-sm text-sm text-bone-100/60">
                * Rates may vary depending on area, surface condition, height, design and material selection.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-px border border-gold-400/20 bg-gold-400/15 md:grid-cols-2 lg:grid-cols-4">
            {service.pricing.map((p, i) => (
              <Reveal key={p.tier} delay={i * 0.06} className="bg-ink-950 p-8">
                <p className="font-mono text-[0.7rem] tracking-[0.28em] uppercase text-gold-400/80">
                  Tier 0{i + 1}
                </p>
                <p className="mt-4 font-display text-3xl text-bone-50">{p.tier}</p>
                <p className="mt-6 marker-num text-4xl text-gold-300">{p.range}</p>
                <p className="mt-1 font-mono text-xs text-bone-100/50">{service.unit}</p>
                <p className="mt-6 text-sm leading-relaxed text-bone-100/60">{p.note}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA + Next */}
      <section className="relative border-b border-gold-400/10 py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionLabel number="04" label="Next Step" />
              <Reveal>
                <h2 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-bone-50 md:text-6xl">
                  Get a written quote for{" "}
                  <span className="font-display-wonk italic font-light text-gold-300">
                    {service.title.toLowerCase()}.
                  </span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-10 flex flex-wrap items-center gap-5">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-4 bg-gold-400 px-8 py-5 font-mono text-xs uppercase tracking-[0.24em] text-ink-950 transition hover:bg-gold-300"
                  >
                    Book a Free Site Visit{" "}
                    <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                  <a
                    href={`tel:${site.contact.phone}`}
                    className="group inline-flex items-center gap-3 border border-gold-400/40 px-8 py-5 font-mono text-xs uppercase tracking-[0.24em] text-bone-50 transition hover:border-gold-400 hover:bg-gold-400/5"
                  >
                    <Phone size={14} className="text-gold-400" />
                    {site.contact.phone}
                  </a>
                </div>
              </Reveal>
            </div>

            <Reveal className="lg:col-span-5">
              <Link
                to={`/services/${next.slug}`}
                className="group relative block h-full overflow-hidden border border-gold-400/30 bg-ink-900 p-8 transition hover:bg-ink-800 lg:p-10"
              >
                <p className="eyebrow text-gold-400/80">Up Next · {next.number}</p>
                <p className="mt-6 font-display text-3xl leading-[1.05] text-bone-50 transition group-hover:text-gold-300 md:text-4xl">
                  {next.title}
                </p>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-bone-100/60">{next.short}</p>
                <span className="mt-10 inline-flex items-center gap-3 font-mono text-[0.7rem] tracking-[0.24em] uppercase text-bone-100/70 transition group-hover:text-gold-300">
                  Continue{" "}
                  <ArrowUpRight size={14} />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
