import { Sparkles, MessageCircle, MapPin, Star, ShieldCheck, Clock, Truck } from 'lucide-react';
import { businessConfig, buildWhatsAppLink } from '../config';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-brand-soft pt-28 pb-20 sm:pt-32 lg:pt-36 lg:pb-28"
    >
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-gold-200/40 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, #f97316 1px, transparent 0)',
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8">
        <div className="text-center lg:text-left">
          <span className="reveal inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-brand-700 shadow-soft ring-1 ring-brand-100">
            <Sparkles className="h-3.5 w-3.5 text-gold-500" />
            Laundry Profesional di Kendari
          </span>

          <h1
            className="reveal mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl"
            data-delay="80"
          >
            {businessConfig.name.split(' ').slice(0, 2).join(' ')}{' '}
            <span className="text-gradient-brand">
              {businessConfig.name.split(' ').slice(2).join(' ')}
            </span>
          </h1>

          <p
            className="reveal mx-auto mt-5 max-w-xl text-lg font-medium text-brand-600 lg:mx-0"
            data-delay="160"
          >
            {businessConfig.tagline}
          </p>

          <p
            className="reveal mx-auto mt-4 max-w-xl text-base leading-relaxed text-gray-600 lg:mx-0"
            data-delay="220"
          >
            {businessConfig.shortDescription} Kami siap membuat hari Anda lebih
            mudah dengan layanan antar-jemput praktis.
          </p>

          <div
            className="reveal mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
            data-delay="300"
          >
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-brand px-7 py-3.5 text-base font-semibold text-white shadow-brand transition-all duration-300 hover:shadow-soft-lg hover:brightness-105 sm:w-auto"
            >
              <MessageCircle className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
              Pesan via WhatsApp
            </a>
            <a
              href={businessConfig.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-base font-semibold text-gray-800 shadow-soft ring-1 ring-gray-200 transition-all duration-300 hover:bg-brand-50 hover:text-brand-700 hover:ring-brand-200 sm:w-auto"
            >
              <MapPin className="h-5 w-5 text-brand-500 transition-transform duration-300 group-hover:scale-110" />
              Lihat Lokasi
            </a>
          </div>

          <div
            className="reveal mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-gray-600 lg:justify-start"
            data-delay="380"
          >
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-brand-500" />
              Terpercaya
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-brand-500" />
              Cepat & Tepat Waktu
            </span>
            <span className="inline-flex items-center gap-2">
              <Truck className="h-4 w-4 text-brand-500" />
              Antar-Jemput
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="reveal-right relative mx-auto max-w-md lg:max-w-none">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-brand opacity-20 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] bg-white shadow-soft-lg ring-1 ring-black/5">
              <img
                src="/images/tampak-depan.png"
                alt="Mesin cuci modern Fassyana Laundry"
                className="h-[420px] w-full object-cover sm:h-[480px] lg:h-[540px]"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-900/30 via-transparent to-transparent" />
            </div>

            {/* Floating rating card */}
            <div className="absolute -left-4 top-8 hidden rounded-2xl bg-white p-4 shadow-soft-lg ring-1 ring-black/5 sm:block animate-float">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-100">
                  <Star className="h-5 w-5 fill-gold-500 text-gold-500" />
                </div>
                <div>
                  <p className="text-lg font-bold leading-none text-gray-900">4.9</p>
                  <p className="text-xs text-gray-500">Rating Pelanggan</p>
                </div>
              </div>
            </div>

            {/* Floating express card */}
            <div
              className="absolute -right-4 bottom-10 hidden rounded-2xl bg-white p-4 shadow-soft-lg ring-1 ring-black/5 sm:block animate-float"
              style={{ animationDelay: '1.5s' }}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100">
                  <Clock className="h-5 w-5 text-brand-600" />
                </div>
                <div>
                  <p className="text-sm font-bold leading-none text-gray-900">Express 6 Jam</p>
                  <p className="text-xs text-gray-500">Pengerjaan kilat</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        <svg
          viewBox="0 0 1440 80"
          className="h-12 w-full fill-white sm:h-16"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,40 C240,80 480,0 720,32 C960,64 1200,80 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
