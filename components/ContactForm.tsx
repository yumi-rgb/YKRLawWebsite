'use client'

import { useState } from 'react'

type FormState = 'idle' | 'submitting' | 'success' | 'error'

export default function ContactForm({ compact = false }: { compact?: boolean }) {
  const [state, setState] = useState<FormState>('idle')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('submitting')
    const data = new FormData(e.currentTarget)
    data.append('access_key', '881777c7-a460-405f-8b40-afd308ff6971')
    data.append('subject', 'New Consultation Request — medinacriminaldefense.com')
    data.append('from_name', 'Law Office of Yu Mi Kim-Reynolds Website')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
      })
      const json = await res.json()
      setState(json.success ? 'success' : 'error')
      if (json.success) (e.target as HTMLFormElement).reset()
    } catch {
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div className="bg-green-50 border border-green-200 rounded-[10px] p-6 text-center">
        <svg className="w-9 h-9 text-green-600 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="font-serif text-[#0F172A] text-lg mb-1">Message received.</p>
        <p className="text-sm text-[#6B7280]">We will respond as quickly as possible. For urgent matters, please call directly.</p>
      </div>
    )
  }

  const inputClass = "w-full border border-[#E5E7EB] rounded-[6px] px-3.5 py-2.5 text-sm text-[#222222] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#C7A84F]/40 focus:border-[#C7A84F] transition bg-white"
  const labelClass = "block text-xs font-medium text-[#222222] mb-1.5 uppercase tracking-wide"

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className={compact ? 'grid grid-cols-1 sm:grid-cols-2 gap-4' : 'grid grid-cols-1 sm:grid-cols-2 gap-4'}>
        <div>
          <label htmlFor="name" className={labelClass}>Name <span className="text-red-400">*</span></label>
          <input type="text" id="name" name="name" required className={inputClass} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>Phone <span className="text-red-400">*</span></label>
          <input type="tel" id="phone" name="phone" required className={inputClass} placeholder="(330) 000-0000" />
        </div>
      </div>
      <div>
        <label htmlFor="email" className={labelClass}>Email</label>
        <input type="email" id="email" name="email" className={inputClass} placeholder="your@email.com" />
      </div>
      <div>
        <label htmlFor="message" className={labelClass}>Message</label>
        <textarea id="message" name="message" rows={compact ? 3 : 4}
          className={`${inputClass} resize-none`}
          placeholder="Briefly describe your situation. Do not include sensitive details here." />
      </div>
      <p className="text-xs text-[#9CA3AF]">
        Consultations are confidential. Submitting this form does not create an attorney-client relationship.
      </p>
      {state === 'error' && (
        <p className="text-red-600 text-sm">Something went wrong. Please call us directly at {' '}
          <a href="tel:+13303319172" className="underline">(330) 331-9172</a>.
        </p>
      )}
      <button type="submit" disabled={state === 'submitting'}
        className="w-full py-3 bg-[#0F172A] text-white font-semibold rounded-[6px] hover:bg-[#1a2744] transition-colors disabled:opacity-60">
        {state === 'submitting' ? 'Sending…' : 'Request Consultation'}
      </button>
    </form>
  )
}
