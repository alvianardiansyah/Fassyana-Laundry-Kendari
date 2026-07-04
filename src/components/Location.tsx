import { MapPin, ExternalLink, Navigation, Clock } from 'lucide-react';
import { businessConfig } from '../config';
import SectionHeading from './SectionHeading';

export default function Location() {
  return (
    <section
      id="location"
      className="relative bg-gradient-brand-soft py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Lokasi Kami"
          title="Mudah Dijangkau di Kota Kendari"
          description="Kunjungi langsung tempat usaha kami atau buka lokasi di Google Maps."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          <div className="reveal-left lg:col-span-2">
            <div className="flex h-full flex-col justify-between rounded-3xl bg-white p-7 shadow-soft ring-1 ring-black/5 sm:p-8">
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-brand shadow-brand">
                  <MapPin className="h-7 w-7 text-white" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-gray-900">
                  {businessConfig.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {businessConfig.address}
                </p>

                <div className="mt-6 space-y-3">
                  <div className="flex items-start gap-3 rounded-2xl bg-brand-50 p-4 ring-1 ring-brand-100">
                    <Clock className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-600" />
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Jam Operasional</p>
                      <p className="text-sm text-gray-600">{businessConfig.operatingHours}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-2xl bg-gold-50 p-4 ring-1 ring-gold-100">
                    <Navigation className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold-600" />
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Area Layanan</p>
                      <p className="text-sm text-gray-600">Kota Kendari & sekitarnya (antar-jemput)</p>
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={businessConfig.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand px-6 py-3.5 text-sm font-semibold text-white shadow-brand transition-all duration-300 hover:shadow-soft-lg hover:brightness-105"
              >
                <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                Buka di Google Maps
              </a>
            </div>
          </div>

          <div className="reveal-right lg:col-span-3">
            <div className="overflow-hidden rounded-3xl bg-white p-2 shadow-soft ring-1 ring-black/5">
              <div className="overflow-hidden rounded-2xl">
                <iframe
                  src={businessConfig.mapsEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '420px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  title={`Peta lokasi ${businessConfig.name}`}
                  className="block h-[420px] w-full lg:h-full lg:min-h-[480px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
