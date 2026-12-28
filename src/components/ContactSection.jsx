import { ArrowUpRight } from './Icons.jsx'
import { WhatsAppIcon } from './Icons.jsx'
import InquiryForm from './InquiryForm.jsx'
import { getWhatsAppUrl, WHATSAPP_DISPLAY_NUMBER } from '../lib/contact.js'

export default function ContactSection() {
  return (
    <>
      <section className="page-gutter grid grid-cols-1 items-center gap-10 border-b border-[#24231f]/10 py-16 md:grid-cols-[1fr_auto] md:py-20">
        <div>
          <p className="mb-4 text-[10px] uppercase tracking-[0.22em] text-[#74765b]">A note from our clients</p>
          <blockquote className="font-editorial max-w-[760px] text-[30px] leading-[1.2] tracking-[-0.02em] sm:text-[38px]">“They made our house feel less like a renovation and more like <span className="italic text-[#8b8b70]">ourselves.</span>”</blockquote>
          <p className="mt-5 text-[10px] uppercase tracking-[0.14em] text-[#77756b]">Maya & Oliver <span className="px-1">·</span> The Sunday House</p>
        </div>
        <div className="hidden size-[116px] place-items-center rounded-full border border-[#74765b]/40 text-[#74765b] md:grid">
          <span className="font-editorial text-[16px] italic leading-[1.1]">Spaces<br />with soul</span>
        </div>
      </section>

      <section id="contact" className="page-gutter relative overflow-hidden bg-[#e5e2d8] py-20 md:py-28">
        <div className="pointer-events-none absolute -right-10 -top-20 size-[360px] rounded-full border border-[#74765b]/10 sm:right-20 sm:size-[500px]" />
        <div className="pointer-events-none absolute -right-2 -top-12 size-[290px] rounded-full border border-[#74765b]/10 sm:right-28 sm:size-[430px]" />
        <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="mb-5 text-[10px] uppercase tracking-[0.24em] text-[#74765b]">The next chapter starts here</p>
            <h2 className="font-editorial text-[clamp(3.25rem,12vw,6rem)] leading-[0.9] tracking-[-0.04em]">Tell us what<br /><span className="italic text-[#8b8b70]">you’re dreaming.</span></h2>
            <p className="mt-7 max-w-[360px] text-[13px] leading-[1.8] text-[#68665e]">A couple of quick details is all it takes. We’ll get back to you about your space.</p>
            <a href={getWhatsAppUrl()} target="_blank" rel="noreferrer" className="group mt-8 inline-flex min-h-12 items-center gap-3 border border-[#74765b]/35 bg-[#f7f5f0]/50 px-4 py-3 transition-colors hover:border-[#74765b] hover:bg-[#f7f5f0]">
              <WhatsAppIcon className="size-5 text-[#74765b]" />
              <span className="text-left">
                <span className="block text-[10px] text-[#55544c]">Rather chat? WhatsApp us</span>
                <span className="mt-0.5 block text-[9px] tracking-[0.05em] text-[#89877c]">{WHATSAPP_DISPLAY_NUMBER}</span>
              </span>
              <span className="ml-1 text-[#74765b] transition-transform group-hover:translate-x-1"><ArrowUpRight /></span>
            </a>
          </div>
          <InquiryForm />
        </div>
      </section>

      <footer className="page-gutter flex flex-col justify-between gap-5 bg-[#24231f] py-7 text-[#f7f5f0] sm:flex-row sm:items-center">
        <a href="#home" className="font-editorial text-[24px] tracking-[0.03em]">forma <span className="font-sans text-[8px] uppercase tracking-[0.2em] text-white/55">interior studio</span></a>
        <p className="text-[9px] tracking-[0.08em] text-white/55">© 2025 Forma Studio. Thoughtfully made.</p>
        <a href={getWhatsAppUrl()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[10px] tracking-[0.08em] text-white/75 transition-colors hover:text-white"><WhatsAppIcon className="size-4" /> WhatsApp us ↗</a>
      </footer>
    </>
  )
}
