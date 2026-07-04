import { Phone, MessageCircle, MapPin, Clock, ArrowRight } from 'lucide-react';
import { businessConfig, buildWhatsAppLink } from '../config';
import SectionHeading from './SectionHeading';

export default function Contact() {
  const items = [
    {
      icon: Phone,
      label: 'Telepon',
      value: businessConfig.phone,
      href: `tel:${businessConfig.phone.replace(/\s/g, '')}`,
      accent: 'brand' as const,
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: businessConfig.phone,
      href: buildWhatsAppLink(),
      accent: 'gold' as const,
    },
    {
      icon: MapPin,
      label: 'Alamat',
      value: businessConfig.address,
      href: businessConfig.mapsLink,
      accent: 'brand' as const,
    },
    {
      icon: Clock,
      label: 'Jam Operasional',
      value: businessConfig.operatingHours,
      href: null,
      accent: 'gold' as const,
    },
  ];

  const accentMap = {
    brand: {
      bg: 'bg-brand-50',
      text: 'text-brand-600',
      ring: 'ring-brand-100',
      hover: 'group-hover:bg-gradient-brand group-hover:text-white group-hover:shadow-brand',
    },
    gold: {
      bg: 'bg-gold-50',
      text: 'text-gold-600',
      ring: 'ring-gold-100',
      hover: 'group-hover:bg-gradient-brand group-hover:text-white group-hover:shadow-brand',
    },
  };

  return (
    <section id="contact" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Hubungi Kami"
          title="Siap Melayani Kebutuhan Laundry Anda"
          description="Hubungi kami sekarang dan rasakan pelayanan laundry profesional di Kendari."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => {
            const Icon = item.icon;
            const accent = accentMap[item.accent];
            const Wrapper = item.href ? 'a' : 'div';
            return (
              <Wrapper
                key={item.label}
                {...(item.href
                  ? {
                      href: item.href,
                      target: item.href.startsWith('http') ? '_blank' : undefined,
                      rel: 'noopener noreferrer',
                    }
                  : {})}
                className={`reveal group block rounded-3xl border border-gray-100 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-soft-lg ${
                  item.href ? 'cursor-pointer' : ''
                }`}
                data-delay={String(i * 80)}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${accent.bg} ${accent.text} ring-1 ${accent.ring} transition-all duration-300 ${accent.hover}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  {item.label}
                </p>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-gray-800">
                  {item.value}
                </p>
              </Wrapper>
            );
          })}
        </div>

        <div className="reveal mt-12 overflow-hidden rounded-3xl bg-gradient-brand shadow-brand">
          <div className="grid items-center gap-6 p-8 sm:p-10 lg:grid-cols-3 lg:p-12">
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-bold text-white sm:text-3xl">
                Pesan Sekarang via WhatsApp
              </h3>
              <p className="mt-3 max-w-xl text-base text-white/90">
                Tim kami siap membantu Anda. Klik tombol di samping untuk memesan
                layanan laundry dengan cepat dan mudah.
              </p>
            </div>
            <div className="lg:text-right">
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-white px-7 py-4 text-base font-bold text-brand-600 shadow-soft-lg transition-all duration-300 hover:bg-brand-50 hover:shadow-soft lg:w-auto"
              >
                <MessageCircle className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                Pesan Sekarang
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
