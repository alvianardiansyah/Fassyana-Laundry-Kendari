import { useEffect, useState } from "react";
import { Menu, X, Sparkles, Phone } from "lucide-react";
import { businessConfig, buildWhatsAppLink } from "../config";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = businessConfig.navLinks.map((l) => l.href.slice(1));
      const current = sections.find((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 120 && rect.bottom >= 120;
      });
      if (current) setActive(`#${current}`);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/90 shadow-soft backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNav("#home");
          }}
          className="group flex items-center gap-2.5"
        >
          <span className="flex h-11 w-11 overflow-hidden rounded-2xl shadow-brand transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
            <img
              src="/images/logo.png"
              alt="Fassyana Laundry"
              className="h-full w-full object-cover"
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span
              className={`text-base font-bold tracking-tight transition-colors duration-300 sm:text-lg ${
                scrolled ? "text-gray-900" : "text-gray-900"
              }`}
            >
              Fassyana
            </span>
            <span className="text-[0.65rem] font-semibold uppercase tracking-widest text-brand-600">
              Laundry Kendari
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {businessConfig.navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.href);
                }}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  active === link.href
                    ? "text-brand-600"
                    : "text-gray-700 hover:text-brand-600"
                }`}
              >
                {link.label}
                {active === link.href && (
                  <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-gradient-brand" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-brand px-5 py-2.5 text-sm font-semibold text-white shadow-brand transition-all duration-300 hover:shadow-soft-lg hover:brightness-105"
          >
            <Phone className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
            Pesan Sekarang
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-gray-800 shadow-soft ring-1 ring-gray-100 transition hover:bg-brand-50 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <div
        className={`overflow-hidden bg-white/95 backdrop-blur-md transition-[max-height,opacity] duration-300 lg:hidden ${
          open ? "max-h-[480px] opacity-100 shadow-soft" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="space-y-1 px-4 py-4 sm:px-6">
          {businessConfig.navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.href);
                }}
                className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                  active === link.href
                    ? "bg-brand-50 text-brand-600"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-brand px-4 py-3 text-sm font-semibold text-white shadow-brand"
            >
              <Phone className="h-4 w-4" />
              Pesan via WhatsApp
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
