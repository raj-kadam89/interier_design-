import { ArrowRight } from './Icons.jsx'

const services = [
  { number: '01', title: 'Full-service interiors', copy: 'A thoughtful start-to-finish partnership, from first sketches to the last cushion.' },
  { number: '02', title: 'Room refresh', copy: 'A fresh point of view for the spaces you already love and live in.' },
  { number: '03', title: 'Creative direction', copy: 'Clear ideas and a considered plan to help bring your own project to life.' },
]

export default function StudioSection() {
  return (
    <>
      <section id="studio" className="page-gutter grid grid-cols-1 items-center gap-12 py-24 md:grid-cols-2 md:gap-20 md:py-32">
        <div className="relative min-h-[430px] overflow-hidden md:h-[560px]">
          <img
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1300&q=85"
            alt="Artful interior layered with tactile materials and natural light"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute bottom-0 right-0 bg-[#f7f5f0] px-5 py-4 font-editorial text-[19px] italic text-[#777569]">Collected, never decorated.</div>
        </div>
        <div className="max-w-[510px] md:pl-3">
          <p className="mb-5 text-[10px] uppercase tracking-[0.24em] text-[#74765b]">A little about us</p>
          <h2 className="font-editorial text-5xl leading-[0.98] tracking-[-0.035em] sm:text-6xl">Good design is<br />felt, not <span className="italic text-[#8b8b70]">announced.</span></h2>
          <p className="mt-7 text-[13px] leading-[1.95] text-[#68665e]">
            Forma is an independent interior studio for people who care about how a space makes them feel. We pair an intuitive eye with thoughtful detail to make rooms that grow more meaningful with time.
          </p>
          <p className="mt-4 text-[13px] leading-[1.95] text-[#68665e]">
            Natural materials, old things with stories, and just enough unexpected — every choice has a reason, and every room has room for you.
          </p>
          <a href="#contact" className="group mt-8 inline-flex items-center gap-3 border-b border-[#74765b] pb-2 text-[11px] tracking-[0.06em]">
            Get to know the studio <span className="transition-transform group-hover:translate-x-1"><ArrowRight /></span>
          </a>
          <div className="mt-12 flex gap-10 border-t border-[#24231f]/10 pt-5">
            <div><p className="font-editorial text-4xl">10<span className="text-[#8b8b70]">+</span></p><p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-[#77756b]">Years of making</p></div>
            <div><p className="font-editorial text-4xl">34</p><p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-[#77756b]">Spaces made personal</p></div>
            <div><p className="font-editorial text-4xl">1</p><p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-[#77756b]">Very thoughtful team</p></div>
          </div>
        </div>
      </section>

      <section id="services" className="page-gutter bg-[#74765b] py-24 text-[#f7f5f0] md:py-28">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[0.75fr_1.25fr] md:gap-20">
          <div>
            <p className="mb-5 text-[10px] uppercase tracking-[0.24em] text-white/65">How we can help</p>
            <h2 className="font-editorial text-5xl leading-[0.95] tracking-[-0.03em] sm:text-6xl">Room to<br /><span className="italic text-[#d9d4c3]">become.</span></h2>
            <p className="mt-6 max-w-[300px] text-[12px] leading-[1.8] text-white/70">A considered process, shaped around you and the way you want to live.</p>
          </div>
          <div>
            {services.map((service) => (
              <a key={service.number} href="#contact" className="group grid grid-cols-[36px_1fr_24px] gap-3 border-t border-white/25 py-6 transition-colors hover:border-white/70 sm:grid-cols-[48px_1fr_24px] sm:gap-5 sm:py-7">
                <span className="pt-1 text-[10px] tracking-[0.1em] text-white/60">{service.number}</span>
                <span>
                  <span className="font-editorial text-[27px] leading-none sm:text-[32px]">{service.title}</span>
                  <span className="mt-2 block max-w-[390px] text-[11px] leading-[1.7] text-white/65">{service.copy}</span>
                </span>
                <span className="mt-1 transition-transform group-hover:translate-x-1"><ArrowRight /></span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
