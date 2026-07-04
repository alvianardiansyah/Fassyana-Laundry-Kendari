import { businessConfig } from '../config';

export default function Process() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-gray-900 py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-0 h-96 w-96 rounded-full bg-gold-500/20 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="reveal inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-300 ring-1 ring-white/15 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
            Alur Pemesanan
          </span>
          <h2 className="reveal mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-[2.5rem]">
            4 Langkah Mudah Pesan Laundry
          </h2>
          <p className="reveal mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
            Proses pemesanan yang simpel dan transparan dari awal hingga cucian siap diambil.
          </p>
        </div>

        <div className="relative mt-16">
          {/* Connecting line */}
          <div className="absolute left-0 right-0 top-9 hidden h-0.5 bg-gradient-to-r from-brand-500/0 via-brand-500/40 to-brand-500/0 lg:block" />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {businessConfig.process.map((step, i) => (
              <div
                key={step.step}
                className="reveal group relative text-center"
                data-delay={String(i * 120)}
              >
                <div className="relative mx-auto flex h-18 w-18 items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-gradient-brand opacity-20 blur-md transition-opacity duration-300 group-hover:opacity-40" />
                  <div className="relative flex h-18 w-18 items-center justify-center rounded-full bg-gradient-brand text-2xl font-extrabold text-white shadow-brand transition-transform duration-300 group-hover:scale-110">
                    {step.step}
                  </div>
                </div>

                <h3 className="mt-5 text-lg font-bold text-white">{step.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-gray-300">
                  {step.description}
                </p>

                {i < businessConfig.process.length - 1 && (
                  <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-gradient-brand lg:hidden" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
