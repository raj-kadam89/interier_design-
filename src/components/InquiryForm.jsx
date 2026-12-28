import { useState } from 'react'
import { ArrowRight, ArrowUpRight } from './Icons.jsx'
import { getWhatsAppUrl } from '../lib/contact.js'

const projectTypes = [
  'A single room',
  'My whole home',
  'A new build',
  'A business or stay',
]

const leadEndpoint = import.meta.env.VITE_GOOGLE_SHEETS_WEB_APP_URL?.trim()

export default function InquiryForm() {
  const [step, setStep] = useState(1)
  const [projectType, setProjectType] = useState('')
  const [details, setDetails] = useState({ name: '', phone: '', city: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  function updateDetail(event) {
    const { name, value } = event.target
    setDetails((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  function continueToDetails(event) {
    event.preventDefault()
    if (!projectType) {
      setErrors({ projectType: 'Choose the kind of project you have in mind.' })
      return
    }
    setErrors({})
    setStep(2)
  }

  async function submitInquiry(event) {
    event.preventDefault()
    const name = details.name.trim()
    const phone = details.phone.trim()
    const phoneDigits = phone.replace(/\D/g, '')
    const nextErrors = {}

    if (name.length < 2) nextErrors.name = 'Please enter your name.'
    if (phoneDigits.length < 10 || phoneDigits.length > 15) nextErrors.phone = 'Enter a valid phone number, including country code if needed.'
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    if (!leadEndpoint) {
      setErrors({ submit: 'The enquiry form is not connected yet. Please WhatsApp us directly for now.' })
      return
    }

    setErrors({})
    setStatus('sending')
    const payload = {
      name,
      phone,
      city: details.city.trim(),
      projectType,
      website: '',
    }

    try {
      await fetch(leadEndpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body: new URLSearchParams({ payload: JSON.stringify(payload) }),
      })
      setStatus('sent')
    } catch {
      setStatus('idle')
      setErrors({ submit: 'We could not send that just now. Please try WhatsApp instead.' })
    }
  }

  if (status === 'sent') {
    const message = `Hi Forma Studio, I just sent an enquiry about ${projectType.toLowerCase()}. My name is ${details.name.trim()}.`

    return (
      <div className="flex min-h-[390px] flex-col items-start justify-center rounded-[3px] bg-[#fbfaf7] p-7 sm:p-10">
        <span className="mb-6 grid size-12 place-items-center rounded-full bg-[#74765b]/10 text-[#74765b]">
          <svg viewBox="0 0 24 24" className="size-6" fill="none" aria-hidden="true">
            <path d="m5 12.5 4.5 4.5L19 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <p className="text-[10px] uppercase tracking-[0.2em] text-[#74765b]">Thank you</p>
        <h3 className="font-editorial mt-3 text-4xl leading-none">We’ll be in touch.</h3>
        <p className="mt-4 max-w-[330px] text-[12px] leading-[1.8] text-[#68665e]">Your enquiry is on its way. If you’d rather chat right now, send us a WhatsApp.</p>
        <a href={getWhatsAppUrl(message)} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 border-b border-[#74765b] pb-2 text-[11px] text-[#55544c]">
          Continue on WhatsApp <ArrowUpRight />
        </a>
      </div>
    )
  }

  return (
    <div className="rounded-[3px] bg-[#fbfaf7] p-6 sm:p-9">
      <div className="mb-7 flex items-center justify-between gap-4">
        <div>
          <p className="text-[9px] uppercase tracking-[0.2em] text-[#74765b]">A good place to start</p>
          <h3 className="font-editorial mt-2 text-[28px] leading-none">{step === 1 ? 'What are you dreaming up?' : 'How can we reach you?'}</h3>
        </div>
        <span className="shrink-0 text-[9px] uppercase tracking-[0.12em] text-[#89877c]">0{step} / 02</span>
      </div>
      <div className="mb-7 h-px bg-[#24231f]/10" aria-hidden="true">
        <div className={`h-px bg-[#74765b] transition-all ${step === 1 ? 'w-1/2' : 'w-full'}`} />
      </div>

      {step === 1 ? (
        <form onSubmit={continueToDetails}>
          <fieldset>
            <legend className="mb-3 text-[11px] text-[#68665e]">Choose the closest fit</legend>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {projectTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  aria-pressed={projectType === type}
                  onClick={() => {
                    setProjectType(type)
                    setErrors({})
                  }}
                  className={`min-h-12 border px-3 text-left text-[11px] transition-colors ${
                    projectType === type
                      ? 'border-[#74765b] bg-[#74765b]/[0.07] text-[#55544c]'
                      : 'border-[#24231f]/10 text-[#68665e] hover:border-[#74765b]/60'
                  }`}
                >
                  <span className="mr-2 text-[#74765b]">{projectType === type ? '●' : '○'}</span>
                  {type}
                </button>
              ))}
            </div>
          </fieldset>
          {errors.projectType && <p role="alert" className="mt-3 text-[11px] text-[#a34c3f]">{errors.projectType}</p>}
          <button type="submit" className="group mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[#74765b] px-5 text-[11px] tracking-[0.05em] text-white transition-colors hover:bg-[#5e6049]">
            Next <span className="transition-transform group-hover:translate-x-1"><ArrowRight /></span>
          </button>
        </form>
      ) : (
        <form onSubmit={submitInquiry} noValidate>
          <label htmlFor="lead-name" className="mb-1.5 block text-[10px] text-[#68665e]">Your name</label>
          <input
            id="lead-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={100}
            required
            value={details.name}
            onChange={updateDetail}
            aria-invalid={Boolean(errors.name)}
            className="mb-4 min-h-11 w-full border border-[#24231f]/15 bg-transparent px-3 text-[12px] outline-none transition-colors placeholder:text-[#aaa89e] focus:border-[#74765b]"
            placeholder="What should we call you?"
          />
          {errors.name && <p role="alert" className="-mt-3 mb-3 text-[10px] text-[#a34c3f]">{errors.name}</p>}

          <label htmlFor="lead-phone" className="mb-1.5 block text-[10px] text-[#68665e]">WhatsApp or phone number</label>
          <input
            id="lead-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={24}
            required
            value={details.phone}
            onChange={updateDetail}
            aria-invalid={Boolean(errors.phone)}
            className="mb-4 min-h-11 w-full border border-[#24231f]/15 bg-transparent px-3 text-[12px] outline-none transition-colors placeholder:text-[#aaa89e] focus:border-[#74765b]"
            placeholder="+91 98765 43210"
          />
          {errors.phone && <p role="alert" className="-mt-3 mb-3 text-[10px] text-[#a34c3f]">{errors.phone}</p>}

          <label htmlFor="lead-city" className="mb-1.5 block text-[10px] text-[#68665e]">Your city <span className="text-[#89877c]">(optional)</span></label>
          <input
            id="lead-city"
            name="city"
            type="text"
            autoComplete="address-level2"
            maxLength={100}
            value={details.city}
            onChange={updateDetail}
            className="min-h-11 w-full border border-[#24231f]/15 bg-transparent px-3 text-[12px] outline-none transition-colors placeholder:text-[#aaa89e] focus:border-[#74765b]"
            placeholder="e.g. Pune"
          />

          <div className="mt-6 grid grid-cols-[auto_1fr] gap-3">
            <button type="button" onClick={() => { setStep(1); setErrors({}) }} className="min-h-12 border border-[#24231f]/15 px-4 text-[11px] text-[#68665e] transition-colors hover:border-[#74765b]">
              Back
            </button>
            <button type="submit" disabled={status === 'sending'} className="group inline-flex min-h-12 items-center justify-center gap-2 bg-[#74765b] px-4 text-[11px] tracking-[0.04em] text-white transition-colors hover:bg-[#5e6049] disabled:cursor-wait disabled:opacity-70">
              {status === 'sending' ? 'Sending…' : 'Send my enquiry'}
              {status !== 'sending' && <span className="transition-transform group-hover:translate-x-1"><ArrowRight /></span>}
            </button>
          </div>
          {errors.submit && (
            <p role="alert" className="mt-4 text-[11px] leading-[1.6] text-[#a34c3f]">
              {errors.submit}{' '}
              <a href={getWhatsAppUrl()} target="_blank" rel="noreferrer" className="underline underline-offset-2">Open WhatsApp</a>
            </p>
          )}
          <p className="mt-4 text-[9px] leading-[1.6] text-[#89877c]">Just the essentials — we’ll only use your details to get back to you about this enquiry.</p>
        </form>
      )}
    </div>
  )
}
