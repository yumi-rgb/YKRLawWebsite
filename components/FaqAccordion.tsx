'use client'

import { useState } from 'react'

type FaqItem = { q: string; a: string }

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <div key={i} className="border border-[#E5E7EB] rounded-[10px] bg-white overflow-hidden">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between px-6 py-4 text-left group"
            aria-expanded={open === i}
          >
            <span className="font-serif text-[#0F172A] text-base pr-4 group-hover:text-[#C7A84F] transition-colors">
              {item.q}
            </span>
            <span className={`shrink-0 w-5 h-5 rounded-full border border-[#E5E7EB] flex items-center justify-center transition-transform duration-200 ${open === i ? 'rotate-45 border-[#C7A84F]' : ''}`}>
              <svg className="w-3 h-3 text-[#C7A84F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </span>
          </button>
          {open === i && (
            <div className="px-6 pb-5 text-sm text-[#222222] leading-relaxed border-t border-[#E5E7EB] pt-4">
              {item.a}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
