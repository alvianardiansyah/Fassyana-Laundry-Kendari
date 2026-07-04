import { CheckCircle2, Sparkles } from 'lucide-react';
import { businessConfig } from '../config';
import SectionHeading from './SectionHeading';

export default function About() {
  const { about } = businessConfig;

  return (
    <section id="about" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="reveal-left relative order-2 lg:order-1">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-brand opacity-10 blur-2xl" />
            <div className="relative grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="overflow-hidden rounded-2xl shadow-soft ring-1 ring-black/5">
                  <img
                    src="/images/rak-pakaian.jpg"
                    alt="Rak pakaian rapi"
                    className="h-56 w-full object-cover sm:h-64"
                    loading="lazy"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl shadow-soft ring-1 ring-black/5">
                  <img
                    src="/images/mesin-cuci.png"
                    alt="Mesin Cuci"
                    className="h-40 w-full object-cover sm:h-48"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="overflow-hidden rounded-2xl shadow-soft ring-1 ring-black/5">
                  <img
                    src="/images/promo.png"
                    alt="Pegawai laundry bekerja"
                    className="h-40 w-full object-cover sm:h-48"
                    loading="lazy"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl shadow-soft ring-1 ring-black/5">
                  <img
                    src="/images/tampak-samping.png"
                    alt="Tempat usaha laundry"
                    className="h-56 w-full object-cover sm:h-64"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-2xl bg-white px-5 py-3.5 shadow-soft-lg ring-1 ring-black/5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-brand">
                  <Sparkles className="h-5 w-5 text-white" />
                </span>
                <div>
                  <p className="text-sm font-bold text-gray-900">Bersih & Wangi</p>
                  <p className="text-xs text-gray-500">Dijamin puas</p>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow={about.title}
              title="Laundry Profesional untuk Keluarga Kendari"
              align="left"
            />
            <div className="mt-6 space-y-4">
              {about.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="reveal text-base leading-relaxed text-gray-600"
                  data-delay={String(i * 100)}
                >
                  {p}
                </p>
              ))}
            </div>

            <ul className="reveal mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2" data-delay="200">
              {['Mesin modern & higienis', 'Deterjen berkualitas premium', 'Antar-jemput area Kendari', 'Pengerjaan tepat waktu'].map(
                (item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-gray-700">
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-brand-500" />
                    {item}
                  </li>
                )
              )}
            </ul>

            <div className="reveal mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4" data-delay="300">
              {about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-gradient-brand-soft p-4 text-center ring-1 ring-brand-100"
                >
                  <p className="text-2xl font-extrabold text-gradient-brand sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-gray-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
