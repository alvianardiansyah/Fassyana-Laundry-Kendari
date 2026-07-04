import { CheckCircle2 } from 'lucide-react';
import { businessConfig } from '../config';
import SectionHeading from './SectionHeading';

export default function Features() {
  return (
    <section id="features" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Kenapa Memilih Kami"
          title="Keunggulan yang Membuat Anda Nyaman"
          description="Kami berkomitmen memberikan pengalaman laundry terbaik dengan layanan yang dapat diandalkan."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {businessConfig.features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className="reveal group relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-soft-lg"
                data-delay={String((i % 4) * 80)}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition-all duration-300 group-hover:bg-gradient-brand group-hover:text-white group-hover:shadow-brand">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-4 flex items-center gap-1.5 text-base font-bold text-gray-900">
                  <CheckCircle2 className="h-4 w-4 text-brand-500" />
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {feature.description}
                </p>

                <span className="pointer-events-none absolute bottom-0 left-0 h-1 w-0 bg-gradient-brand transition-all duration-500 group-hover:w-full" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
