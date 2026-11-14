import { useState } from "react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionLabel from "../components/SectionLabel.jsx";
import { site } from "../data/site.js";
import { services } from "../data/services.js";
import Seo from "../components/Seo.jsx";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    // Honeypot: bots fill the hidden field, humans don't. Feign success.
    if (payload._honey) {
      setSubmitted(true);
      return;
    }
    delete payload._honey;

    const enquirerName =
      typeof payload.name === "string" && payload.name.trim()
        ? payload.name.trim()
        : "Novacoat website";

    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          ...payload,
          subject: `New enquiry from ${enquirerName}`,
          from_name: "Novacoat Website",
        }),
      });
      const result = await res.json().catch(() => ({}));
      if (res.ok && result.success) {
        setSubmitted(true);
      } else {
        setError(
          result.message ||
            "Something went wrong. Please call or WhatsApp us instead.",
        );
      }
    } catch {
      setError(
        `Network error. Please call or WhatsApp us on ${site.contact.phone}.`,
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Seo title="Contact & Free Site Visit" description="Call 9800667090, WhatsApp or send a message to book a free site visit with NOVACOAT, painting and waterproofing specialists in Murshidabad, West Bengal." />
      <PageHeader
        eyebrow="Contact · Free site visit"
        title="Start with a"
        italic="walk-through."
        lead={
          <>
            Send us a message, call the founder directly, or just drop a
            WhatsApp. We'll respond within working hours and schedule a free
            site visit at your convenience — no obligation, no pressure.
          </>
        }
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?q=60&w=1600&auto=format&fit=crop"
      />

      {/* Contact cards */}
      <section className="border-b border-gold-400/10 py-20">
        <div className="mx-auto grid max-w-[1400px] gap-px overflow-hidden border border-gold-400/20 bg-gold-400/15 px-6 lg:grid-cols-4 lg:px-10">
          <Card
            icon={<Phone size={18} />}
            label="Call"
            value={site.contact.phone}
            sub={site.founder.name}
            href={`tel:${site.contact.phone}`}
          />
          <Card
            icon={<MessageCircle size={18} />}
            label="WhatsApp"
            value={site.contact.phone}
            sub="Instant response"
            href={`https://wa.me/91${site.contact.phone}`}
          />
          <Card
            icon={<Mail size={18} />}
            label="Email"
            value={site.contact.email}
            sub="Quotes & tenders"
            href={`mailto:${site.contact.email}`}
          />
          <Card
            icon={<MapPin size={18} />}
            label="Studio"
            value={`${site.location.city}, ${site.location.state}`}
            sub={`PIN ${site.location.pin}`}
          />
        </div>
      </section>

      {/* Form + Studio */}
      <section className="border-b border-gold-400/10 py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-16 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-7">
            <SectionLabel number="01" label="Tell us about the surface" />
            <Reveal>
              <h2 className="mt-6 font-display text-3xl leading-[1.05] tracking-tight text-bone-50 md:text-4xl">
                A few details and{" "}
                <span className="font-display-wonk italic font-light text-gold-300">
                  we'll handle the rest.
                </span>
              </h2>
            </Reveal>

            {submitted ? (
              <Reveal>
                <div className="mt-12 border border-gold-400/30 bg-ink-900 p-10">
                  <CheckCircle2 className="text-gold-400" size={40} />
                  <p className="mt-6 font-display text-3xl text-bone-50">
                    Thank you.
                  </p>
                  <p className="mt-4 max-w-lg text-base leading-relaxed text-bone-100/70">
                    Your message is in. {site.founder.name} or{" "}
                    {site.associate.name} will reach out shortly to schedule a
                    free site visit. If it's urgent, call us on{" "}
                    <a
                      href={`tel:${site.contact.phone}`}
                      className="text-gold-300 underline-offset-4 hover:underline"
                    >
                      {site.contact.phone}
                    </a>
                    {"."}
                  </p>
                </div>
              </Reveal>
            ) : (
              <form onSubmit={handleSubmit} className="mt-10 space-y-6">
                {/* Honeypot — hidden from users, catches bots */}
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />
                <Reveal>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      label="Your Name"
                      name="name"
                      placeholder="Full name"
                      required
                      autoComplete="name"
                      maxLength={80}
                    />
                    <Field
                      label="Phone"
                      name="phone"
                      type="tel"
                      placeholder="Mobile number"
                      required
                      inputMode="numeric"
                      autoComplete="tel-national"
                      maxLength={10}
                      pattern="[6-9][0-9]{9}"
                      title="Enter a valid 10-digit mobile number"
                      onInput={(e) => {
                        e.currentTarget.value = e.currentTarget.value
                          .replace(/\D/g, "")
                          .slice(0, 10);
                      }}
                    />
                  </div>
                </Reveal>
                <Reveal delay={0.05}>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      label="Email"
                      name="email"
                      type="email"
                      placeholder="you@email.com"
                      autoComplete="email"
                      maxLength={120}
                    />
                    <SelectField label="Service Required" name="service">
                      <option value="">— Select a service —</option>
                      {services.map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.title}
                        </option>
                      ))}
                      <option value="other">Other / Not sure</option>
                    </SelectField>
                  </div>
                </Reveal>
                <Reveal delay={0.1}>
                  <Field
                    label="City / Location"
                    name="city"
                    placeholder="Where's the project located?"
                    autoComplete="address-level2"
                    maxLength={100}
                  />
                </Reveal>
                <Reveal delay={0.15}>
                  <TextArea
                    label="Project Details"
                    name="message"
                    placeholder="Approximate area, surface condition, timeline, anything we should know."
                    rows={4}
                    maxLength={2000}
                  />
                </Reveal>
                <Reveal delay={0.2}>
                  <div className="flex flex-wrap items-center justify-between gap-6 border-t border-gold-400/15 pt-6">
                    <p className="max-w-sm text-xs text-bone-100/50">
                      By submitting, you'll be contacted by the Novacoat team
                      for a free site visit. We don't sell or share your
                      details.
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="group inline-flex items-center gap-4 bg-gold-400 px-7 py-4 font-mono text-xs uppercase tracking-[0.24em] text-ink-950 transition hover:bg-gold-300 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting ? "Sending…" : "Send the message"}{" "}
                      <ArrowUpRight
                        size={16}
                        className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </button>
                  </div>
                  {error && (
                    <p className="mt-4 text-sm text-red-300/90">{error}</p>
                  )}
                </Reveal>
              </form>
            )}
          </div>

          <div className="lg:col-span-5">
            <SectionLabel number="02" label="The Studio" />
            <Reveal>
              <div className="mt-6 border border-gold-400/20 bg-ink-900">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <iframe
                    title="Novacoat studio location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3388.763198220927!2d88.05439147536025!3d24.52683137814867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39fa4908f33c6571%3A0x159883365efe3161!2sNOVACOAT%20Painting%20Services!5e1!3m2!1sen!2sin!4v1782285548886!5m2!1sen!2sin"
                    className="h-full w-full grayscale-[40%] contrast-110"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
                <div className="p-8">
                  <p className="font-display text-2xl text-bone-50">
                    {site.brand} Studio
                  </p>

                  <div className="mt-6 border-t border-gold-400/15 pt-6">
                    <p className="font-mono text-[0.65rem] uppercase tracking-widest text-gold-400/80">
                      Working hours
                    </p>
                    <p className="mt-2 text-sm text-bone-100/70">
                      Monday — Saturday · 09:00 – 19:00
                    </p>
                    <p className="text-sm text-bone-100/70">
                      Sunday · By appointment
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function Card({ icon, label, value, sub, href }) {
  const body = (
    <div className="group h-full bg-ink-900 p-8 transition hover:bg-ink-800">
      <span className="text-gold-400">{icon}</span>
      <p className="mt-6 font-mono text-[0.65rem] tracking-[0.28em] uppercase text-bone-100/50">
        {label}
      </p>
      <p className="mt-3 break-all font-display text-xl text-bone-50 transition group-hover:text-gold-300">
        {value}
      </p>
      {sub && <p className="mt-2 text-xs text-bone-100/50">{sub}</p>}
    </div>
  );
  return href ? (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
    >
      {body}
    </a>
  ) : (
    body
  );
}

function PersonCard({ name, role, phone }) {
  return (
    <div className="bg-ink-900 p-6">
      <p className="font-mono text-[0.65rem] uppercase tracking-widest text-gold-400/80">
        {role}
      </p>
      <p className="mt-3 font-display text-lg text-bone-50">{name}</p>
      <a
        href={`tel:${phone}`}
        className="link-gold mt-4 inline-flex items-center gap-2 font-mono text-xs tracking-wider text-bone-100/80"
      >
        <Phone size={12} className="text-gold-400" />
        {phone}
      </a>
    </div>
  );
}

function Field({ label, name, type = "text", placeholder, required, ...rest }) {
  return (
    <label className="block">
      <span className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-bone-100/50">
        {label}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        {...rest}
        className="mt-2 block w-full border-b border-gold-400/30 bg-transparent py-2.5 text-sm text-bone-50 placeholder:text-bone-100/30 focus:border-gold-400 focus:outline-none transition"
      />
    </label>
  );
}

function TextArea({ label, name, rows = 4, placeholder, ...rest }) {
  return (
    <label className="block">
      <span className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-bone-100/50">
        {label}
      </span>
      <textarea
        name={name}
        rows={rows}
        placeholder={placeholder}
        {...rest}
        className="mt-2 block w-full resize-none border-b border-gold-400/30 bg-transparent py-2.5 text-sm text-bone-50 placeholder:text-bone-100/30 focus:border-gold-400 focus:outline-none transition"
      />
    </label>
  );
}

function SelectField({ label, name, children }) {
  return (
    <label className="block">
      <span className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-bone-100/50">
        {label}
      </span>
      <select
        name={name}
        defaultValue=""
        className="nc-select mt-2 block w-full border-b border-gold-400/30 bg-transparent py-2.5 text-sm text-bone-50 focus:border-gold-400 focus:outline-none transition appearance-none [color-scheme:dark] [&_option]:bg-ink-900 [&_option]:text-bone-50 [&_option]:px-3 [&_option]:py-1.5"
        style={{
          backgroundImage:
            "linear-gradient(45deg, transparent 50%, #c9a24a 50%), linear-gradient(135deg, #c9a24a 50%, transparent 50%)",
          backgroundPosition:
            "calc(100% - 18px) center, calc(100% - 12px) center",
          backgroundSize: "6px 6px, 6px 6px",
          backgroundRepeat: "no-repeat",
        }}
      >
        {children}
      </select>
    </label>
  );
}
