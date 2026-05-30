import Reveal from "./Reveal.jsx";

export default function PageHeader({ eyebrow, title, italic, lead, image }) {
  return (
    <section className="relative overflow-hidden border-b border-gold-400/15 bg-ink-950 pt-40 pb-24 lg:pt-48">
      <div className="pinstripe pointer-events-none absolute inset-0 opacity-30" />
      {image && (
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-25"
            style={{ backgroundImage: `url(${image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-ink-950 via-ink-950/80 to-ink-950/40" />
        </div>
      )}
      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="eyebrow text-gold-400/80">{eyebrow}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-6 font-display text-[2.6rem] leading-[1.02] tracking-tight text-bone-50 md:text-[4.2rem] lg:text-[5.2rem]">
                {title}
                {italic && (
                  <>
                    {" "}
                    <span className="font-display-wonk italic font-light text-gold-300">{italic}</span>
                  </>
                )}
              </h1>
            </Reveal>
          </div>
          {lead && (
            <Reveal delay={0.2} className="lg:col-span-4">
              <div className="border-l border-gold-400/30 pl-6 text-base leading-relaxed text-bone-100/70">{lead}</div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
