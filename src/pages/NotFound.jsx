import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import Seo from "../components/Seo.jsx";

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="The page you were looking for doesn't exist. Browse NOVACOAT painting and waterproofing services instead." noindex />
    <section className="relative flex min-h-[100svh] items-center bg-ink-950 py-32">
      <div className="pinstripe absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        <Reveal>
          <p className="font-mono text-[0.7rem] tracking-[0.32em] uppercase text-gold-400/80">
            404 · Unfinished surface
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-6 max-w-4xl font-display text-[3.5rem] leading-[0.95] tracking-tight text-bone-50 md:text-[6rem] lg:text-[8rem]">
            Nothing to{" "}
            <span className="font-display-wonk italic font-light text-gold-300">coat here.</span>
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-bone-100/60">
            The page you were looking for doesn't exist — but the work does. Head back to the index, or pick a service.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-12 flex flex-wrap items-center gap-5">
            <Link
              to="/"
              className="group inline-flex items-center gap-4 bg-gold-400 px-8 py-5 font-mono text-xs uppercase tracking-[0.24em] text-ink-950 transition hover:bg-gold-300"
            >
              Back to home{" "}
              <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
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
    </section>
    </>
  );
}
