import { ArrowDown } from './HeroIcons.jsx'

export default function Hero() {
  return (
    <section id="home" className="page-gutter grid min-h-[690px] grid-cols-1 items-center gap-12 py-14 md:min-h-[calc(100svh-82px)] md:grid-cols-[0.88fr_1.12fr] md:gap-10 md:py-12 lg:gap-16">
      <div className="fade-up order-2 max-w-[530px] pb-5 md:order-1 md:pb-0">
        <p className="mb-7 flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-[#74765b]">
          <span className="h-px w-8 bg-[#a6a48e]" />
          Thoughtful spaces, made personal
        </p>
        <h1 className="font-editorial text-[clamp(4.25rem,8vw,7.5rem)] leading-[0.83] tracking-[-0.055em]">
          A feeling<br />you can <span className="text-[#8b8b70] italic">come</span><br />home to.
        </h1>
        <p className="mt-8 max-w-[360px] text-[14px] leading-[1.9] text-[#68665e]">
          We create considered interiors that feel like you — grounded in nature, shaped by light, and made for real life.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-7">
          <a href="#work" className="group inline-flex items-center gap-3 bg-[#74765b] px-6 py-[15px] text-[11px] tracking-[0.08em] text-white transition-colors hover:bg-[#5e6049]">
            Explore our work <span className="transition-transform group-hover:translate-x-1"><ArrowDown className="size-4 -rotate-90" /></span>
          </a>
          <span className="text-[10px] uppercase tracking-[0.16em] text-[#89877c]">Est. 2014 · Brooklyn & beyond</span>
        </div>
      </div>

      <div className="hero-image order-1 relative min-h-[380px] overflow-hidden md:order-2 md:h-[min(70vh,680px)]">
        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=88"
          alt="Sunlit living room with sculptural furniture and natural textures"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
        <div className="absolute bottom-5 left-5 flex items-center gap-3 text-white sm:bottom-7 sm:left-7">
          <span className="grid size-9 place-items-center rounded-full border border-white/60"><ArrowDown className="size-4 rotate-[-45deg]" /></span>
          <span className="text-[10px] uppercase tracking-[0.18em]">A slower kind of living</span>
        </div>
        <div className="absolute right-0 top-7 bg-[#f7f5f0] px-4 py-3 text-[9px] uppercase leading-[1.7] tracking-[0.17em] text-[#777569] sm:right-0">
          Spaces with<br />a sense of soul
        </div>
      </div>
    </section>
  )
}
