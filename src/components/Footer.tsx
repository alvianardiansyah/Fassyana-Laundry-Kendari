import { Sparkles, MapPin, Phone, MessageCircle, Instagram, Facebook, Music2, ArrowUp } from 'lucide-react';
import { businessConfig, buildWhatsAppLink } from '../config';

export default function Footer() {
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative overflow-hidden bg-gray-900 text-gray-300">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-0 h-64 w-64 rounded-full bg-gold-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-brand shadow-brand">
                <Sparkles className="h-6 w-6 text-white" />
              </span>
              <div className="flex flex-col leading-tight">
                <span className="text-lg font-bold text-white">Fassyana</span>
                <span className="text-[0.65rem] font-semibold uppercase tracking-widest text-brand-400">
                  Laundry Kendari
                </span>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-gray-400">
              {businessConfig.shortDescription} Bersih, wangi, cepat, dan terpercaya
              untuk kebutuhan laundry harian Anda di Kota Kendari.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={businessConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-gray-300 ring-1 ring-white/10 transition-all duration-300 hover:bg-gradient-brand hover:text-white hover:shadow-brand"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={businessConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-gray-300 ring-1 ring-white/10 transition-all duration-300 hover:bg-gradient-brand hover:text-white hover:shadow-brand"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={businessConfig.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-gray-300 ring-1 ring-white/10 transition-all duration-300 hover:bg-gradient-brand hover:text-white hover:shadow-brand"
              >
                <Music2 className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Link Cepat
            </h4>
            <ul className="mt-5 space-y-3">
              {businessConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(link.href);
                    }}
                    className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-brand-400"
                  >
                    <span className="h-px w-0 bg-brand-400 transition-all duration-300 group-hover:w-3" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Kontak
            </h4>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-400" />
                <span className="leading-relaxed text-gray-400">{businessConfig.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${businessConfig.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-3 text-gray-400 transition-colors hover:text-brand-400"
                >
                  <Phone className="h-5 w-5 flex-shrink-0 text-brand-400" />
                  {businessConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-400 transition-colors hover:text-brand-400"
                >
                  <MessageCircle className="h-5 w-5 flex-shrink-0 text-brand-400" />
                  Chat WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-center text-sm text-gray-400 sm:text-left">
            &copy; 2026 {businessConfig.name}. Seluruh hak cipta dilindungi.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs font-semibold text-gray-300 ring-1 ring-white/10 transition-all duration-300 hover:bg-gradient-brand hover:text-white"
          >
            Kembali ke Atas
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
