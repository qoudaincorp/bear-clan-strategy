import heroImg from '../assets/hero-illustration.png'

export default function Hero(){
  return (
    <section
      className="
        relative overflow-hidden
        min-h-[100svh] flex items-center
        bg-gradient-to-br from-brand-50 via-stone-50 to-brand-100
        py-12 md:py-0
      "
    >
      {/* soft radial vignettes */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(closest-side, #b8906a 0%, transparent 65%)' }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-6rem] left-[-6rem] h-96 w-96 rounded-full opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(closest-side, #7a5336 0%, transparent 65%)' }}
      />

      <div className="container-fix w-full">
        <div className="grid gap-10 md:gap-12 md:grid-cols-2 md:items-center">
          {/* LEFT: text */}
          <div>
            <p className="inline-block rounded-full bg-brand-100 text-brand-700 px-3 py-1 text-xs font-semibold">
              Consulting • Strategy • Community
            </p>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold leading-tight">
              Building Business-Community Bridges
            </h1>
            <p className="mt-4 text-stone-700 text-base sm:text-lg max-w-prose">
              From negotiation support to partnership strategies, we help you move from ideas to outcomes.
            </p>

            <ul className="mt-6 grid gap-2 text-sm text-stone-700 sm:grid-cols-2">
              <li>• Strategic planning & facilitation</li>
              <li>• Indigenous partnership development</li>
              <li>• Procurement & negotiation support</li>
              <li>• Deal structuring for reconciliation</li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#showcase" className="rounded-xl bg-brand-500 text-white px-5 py-3 font-medium hover:bg-brand-600">
                Explore Services
              </a>
              <a
                href="#contact"
                className="rounded-xl border border-stone-300 px-5 py-3 font-medium hover:border-brand-400 hover:text-brand-700"
              >
                Start a conversation
              </a>
            </div>
          </div>

          {/* RIGHT: illustration */}
          <div className="glass p-3 sm:p-4 md:p-6">
            <div className="aspect-video w-full overflow-hidden rounded-2xl bg-white grid place-items-center">
              <img
                src={heroImg}
                alt="Community partnership illustration"
                className="w-full h-full object-contain"
                loading="eager"
              />
            </div>
            <p className="mt-3 text-xs sm:text-sm text-stone-700">
              Warm, approachable identity grounded in respect and partnership.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
