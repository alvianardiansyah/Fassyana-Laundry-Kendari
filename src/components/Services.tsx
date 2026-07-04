import { ArrowUpRight } from 'lucide-react';
import { businessConfig, buildWhatsAppLink } from '../config';
import SectionHeading from './SectionHeading';

export default function Services() {
  return (
    <section
      id="services"
      className="relative bg-gradient-brand-soft py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Layanan Kami"
          title="Solusi Laundry untuk Setiap Kebutuhan"
          description="Beragam layanan laundry profesional dengan kualitas terjaga dan harga terjangkau."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {businessConfig.services.map((service, i) => {
            const Icon = service.icon;
            return (
              <article
                key={service.name}
                className="reveal-scale group relative overflow-hidden rounded-3xl bg-white p-7 shadow-soft ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft-lg hover:ring-brand-200"
                data-delay={String((i % 3) * 100)}
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-100/60 transition-transform duration-500 group-hover:scale-150" />

                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-brand shadow-brand transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                    <Icon className="h-7 w-7 text-white" />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-gray-900">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {service.description}
                  </p>

                  <a
                    href={buildWhatsAppLink(
                      `Halo, saya ingin memesan layanan ${service.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700"
                  >
                    Pesan layanan ini
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
