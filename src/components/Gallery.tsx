import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { businessConfig } from '../config';
import SectionHeading from './SectionHeading';

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const open = (i: number) => setLightbox(i);
  const close = () => setLightbox(null);
  const prev = () =>
    setLightbox((cur) =>
      cur === null ? null : (cur - 1 + businessConfig.gallery.length) % businessConfig.gallery.length
    );
  const next = () =>
    setLightbox((cur) =>
      cur === null ? null : (cur + 1) % businessConfig.gallery.length
    );

  return (
    <section
      id="gallery"
      className="relative bg-gradient-brand-soft py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Galeri"
          title="Intip Suasana Fassyana Laundry"
          description="Tempat nyaman, mesin modern, dan tim profesional yang siap melayani Anda."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
          {businessConfig.gallery.map((img, i) => (
            <button
              key={img.alt}
              type="button"
              onClick={() => open(i)}
              className={`reveal-scale group relative overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-black/5 ${
                i === 0 ? 'col-span-2 lg:col-span-2 lg:row-span-2' : ''
              }`}
              data-delay={String((i % 3) * 100)}
              aria-label={`Lihat foto ${img.alt}`}
            >
              <div className={`overflow-hidden ${i === 0 ? 'aspect-[16/10] lg:aspect-square' : 'aspect-square'}`}>
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-brand-900/70 via-brand-900/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 translate-y-3 p-4 text-left opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="inline-block rounded-full bg-white/20 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-white backdrop-blur">
                  {img.category}
                </span>
                <p className="mt-2 text-sm font-semibold text-white">{img.alt}</p>
              </div>
              <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-600 opacity-0 shadow-soft transition-all duration-300 group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-900/90 p-4 backdrop-blur-sm"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={close}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            aria-label="Tutup"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:left-6"
            aria-label="Sebelumnya"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-6"
            aria-label="Berikutnya"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <figure
            className="max-h-[85vh] max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={businessConfig.gallery[lightbox].src}
              alt={businessConfig.gallery[lightbox].alt}
              className="max-h-[78vh] w-auto rounded-2xl object-contain shadow-soft-lg"
            />
            <figcaption className="mt-4 text-center">
              <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                {businessConfig.gallery[lightbox].category}
              </span>
              <p className="mt-2 text-sm text-gray-200">
                {businessConfig.gallery[lightbox].alt}
              </p>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
