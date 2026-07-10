import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Logo from "./Logo.jsx";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/commercial", label: "Commercial" },
  { to: "/projects", label: "Projects" },
  { to: "/pricing", label: "Pricing" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeMenu = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-ink-950/85 border-b border-gold-400/15"
          : "bg-gradient-to-b from-ink-950/40 to-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1400px] items-center justify-between px-6 transition-all duration-500 lg:px-10 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <Logo />

        <nav className="hidden items-center gap-10 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `relative font-mono text-[0.72rem] tracking-[0.22em] uppercase transition-colors ${
                  isActive ? "text-gold-300" : "text-bone-100/65 hover:text-bone-50"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}{" "}
                  <span
                    className={`pointer-events-none absolute -bottom-2 left-1/2 h-px -translate-x-1/2 bg-gold-400 transition-all duration-500 ${
                      isActive ? "w-6 opacity-100" : "w-0 opacity-0"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 border border-gold-400/70 bg-transparent px-5 py-2.5 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-gold-200 transition hover:bg-gold-400 hover:text-ink-950"
          >
            Get a Quote{" "}
            <span aria-hidden className="inline-block transition group-hover:translate-x-0.5">→</span>
          </Link>
        </div>

        <button
          className="inline-flex h-10 w-10 items-center justify-center border border-gold-400/30 text-bone-100 lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-gold-400/15 bg-ink-950/95 backdrop-blur-xl">
          <nav className="flex flex-col px-6 py-2">
            {[...links, { to: "/contact", label: "Contact" }].map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `flex items-center justify-between border-b border-bone-100/5 py-4 font-display text-xl tracking-tight ${
                    isActive ? "text-gold-300" : "text-bone-100"
                  }`
                }
              >
                {l.label}{" "}
                <span aria-hidden className="text-bone-100/30">→</span>
              </NavLink>
            ))}
            <Link
              to="/contact"
              onClick={closeMenu}
              className="mt-5 mb-3 inline-flex items-center justify-center gap-3 bg-gold-400 px-6 py-4 font-mono text-xs uppercase tracking-[0.22em] text-ink-950"
            >
              Get a Quote →
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
