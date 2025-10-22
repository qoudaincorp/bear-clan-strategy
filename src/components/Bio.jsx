import bioImg from '../assets/bio-illustration.png'

export default function Bio(){
  return (
    <section
      id="bio"
      className="min-h-[100dvh] flex items-center py-0 bg-white"
    >
      <div
        className="
          container-fix w-full
          grid gap-8
          md:grid-cols-[1fr,1.4fr]
          md:items-center
          py-10 sm:py-12 md:py-0
        "
      >
        {/* LEFT: Image (top on mobile) */}
        <div className="glass p-4 sm:p-6 order-1 md:order-none">
          <div className="w-full rounded-xl overflow-hidden">
            <img
              src={bioImg}
              alt="Illustration of collaboration between Indigenous communities and businesses"
              className="w-full h-auto object-contain"
              loading="lazy"
              sizes="(min-width: 1024px) 480px, (min-width: 640px) 80vw, 100vw"
            />
          </div>
        </div>

        {/* RIGHT: Text */}
        <div className="order-2 md:order-none">
          <h2 className="font-display text-3xl sm:text-4xl font-bold">Who we are</h2>
          <p className="mt-3 text-stone-800 text-base sm:text-lg leading-relaxed max-w-prose">
            Bear Clan Strategies is a northern-based advisory working at the intersection of business,
            community, and culture. We support organizations with practical planning, respectful partnerships,
            and hands-on delivery.
          </p>
          <ul className="mt-4 grid gap-2 text-stone-800 text-sm sm:text-base">
            <li>• Plain-language plans, no jargon</li>
            <li>• Respect for people and place</li>
            <li>• Measurable results</li>
          </ul>

          {/* Stats Row — stacks on mobile, 3-up on sm+ */}
          <div className="mt-8 grid gap-6 grid-cols-1 sm:grid-cols-3 text-center">
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-brand-500">15+</p>
              <p className="text-xs sm:text-sm text-stone-600">Years Experience</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-brand-500">50+</p>
              <p className="text-xs sm:text-sm text-stone-600">Projects Delivered</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-brand-500">20+</p>
              <p className="text-xs sm:text-sm text-stone-600">Communities Served</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
