import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../config';

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* WhatsApp floating button */}
      <a
        href={buildWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Pesan via WhatsApp"
        className="group fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-brand text-white shadow-brand transition-all duration-300 hover:scale-110 hover:shadow-soft-lg sm:bottom-8 sm:right-8"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-brand-500/40" />
        <MessageCircle className="relative h-7 w-7" />
        <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-gray-800 opacity-0 shadow-soft ring-1 ring-black/5 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 translate-x-2">
          Pesan via WhatsApp
        </span>
      </a>

      {/* Back to top button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Kembali ke atas"
        className={`fixed bottom-24 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-600 shadow-soft-lg ring-1 ring-black/5 transition-all duration-300 hover:bg-brand-50 sm:bottom-28 sm:right-8 ${
          showTop
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </>
  );
}
