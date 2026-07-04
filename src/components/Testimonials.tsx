import { Star, Quote } from 'lucide-react';
import { businessConfig } from '../config';
import SectionHeading from './SectionHeading';

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimoni"
          title="Apa Kata Pelanggan Kami"
          description="Ratusan pelanggan telah mempercayakan laundry mereka kepada Fassyana."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {businessConfig.testimonials.map((t, i) => (
            <figure
              key={t.name}
              className="reveal group relative overflow-hidden rounded-3xl bg-gradient-brand-soft p-7 shadow-soft ring-1 ring-brand-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft-lg"
              data-delay={String((i % 3) * 100)}
            >
              <Quote className="absolute -right-2 -top-2 h-20 w-20 text-brand-200/60 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" />

              <div className="relative">
                <div className="flex items-center gap-1">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-gold-500 text-gold-500"
                    />
                  ))}
                </div>

                <blockquote className="mt-4 text-base leading-relaxed text-gray-700">
                  &ldquo;{t.message}&rdquo;
                </blockquote>

                <figcaption className="mt-6 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-brand text-base font-bold text-white shadow-brand">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
