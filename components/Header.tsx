'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useRef, useEffect } from 'react'
import { siteConfig } from '@/lib/siteConfig'

const criminalLinks = [
  { label: 'Criminal Defense Overview', href: '/criminal-defense' },
  { label: 'OVI / DUI', href: '/ovi-dui' },
  { label: 'Domestic Violence', href: '/domestic-violence' },
  { label: 'Drug Charges', href: '/drug-charges' },
  { label: 'Assault & Violent Offenses', href: '/assault-violent-offenses' },
  { label: 'Theft & Property Crimes', href: '/theft-property-crimes' },
  { label: 'Probation Violations', href: '/probation-violations-warrants' },
  { label: 'Bench Warrants / Missed Court', href: '/bench-warrants' },
  { label: 'Appeals / Post-Conviction', href: '/appeals' },
]

const childSupportLinks = [
  { label: 'Felony Non-Support of Dependents', href: '/felony-non-support' },
  { label: 'Child Support Contempt Defense', href: '/child-support-contempt' },
]

const resourceLinks = [
  { label: 'Charged With a Crime — What Happens Next', href: '/what-to-do' },
  { label: 'What Happens at an Arraignment in Ohio', href: '/arraignment-ohio' },
  { label: 'What To Do If You Missed Court', href: '/missed-court' },
  { label: 'Should You Talk to the Police?', href: '/talk-to-police' },
]

function Dropdown({ label, links, mobile, onClose }: {
  label: string
  links: { label: string; href: string }[]
  mobile?: boolean
  onClose?: () => void
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  if (mobile) {
    return (
      <div>
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between py-2.5 text-sm font-medium text-[#0F172A] border-b border-[#E5E7EB]"
        >
          {label}
          <svg className={`w-4 h-4 text-[#C7A84F] transition-transform ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {open && (
          <div className="pl-4 py-1 space-y-0.5">
            {links.map(link => (
              <Link key={link.href} href={link.href} onClick={onClose}
                className="block py-2 text-sm text-[#222222] hover:text-[#C7A84F] transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div ref={ref} className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}>
      <button
        className="flex items-center gap-1 text-sm font-medium text-[#222222] hover:text-[#C7A84F] transition-colors py-1"
        onClick={() => setOpen(!open)}
      >
        {label}
        <svg className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="absolute top-full left-0 w-64 bg-white border border-[#E5E7EB] rounded-[10px] shadow-[0_8px_24px_rgba(15,23,42,0.10)] py-2 z-50 mt-1">
          {links.map(link => (
            <Link key={link.href} href={link.href}
              className="block px-4 py-2.5 text-sm text-[#222222] hover:text-[#C7A84F] hover:bg-[#FAFAFA] transition-colors"
              onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="bg-white border-b border-[#E5E7EB] sticky top-0 z-50 shadow-[0_2px_8px_rgba(15,23,42,0.06)]">

      {/* Top strip */}
      <div className="bg-[#0F172A]">
        <div className="max-w-[1200px] mx-auto px-4 py-2 flex items-center justify-between gap-4">
          <p className="text-white/60 text-xs hidden sm:block">
            Serving Medina County · Wayne County · Summit County · Northeast Ohio
          </p>
          <div className="flex items-center gap-3 sm:gap-4 sm:ml-auto whitespace-nowrap text-white font-semibold text-xs sm:text-sm">
            <a href={siteConfig.payInvoiceUrl} target="_blank" rel="noopener noreferrer"
              className="hover:text-[#C7A84F] transition-colors">
              Pay an Invoice
            </a>
            <a href={siteConfig.payRetainerUrl} target="_blank" rel="noopener noreferrer"
              className="hover:text-[#C7A84F] transition-colors">
              Pay a Retainer
            </a>
          </div>
          <a href={siteConfig.phoneHref}
            className="flex items-center gap-1.5 text-[#C7A84F] font-semibold text-xs sm:text-sm whitespace-nowrap hover:text-white transition-colors ml-auto sm:ml-0">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            {siteConfig.phone}
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="flex items-center justify-between h-20 gap-4 xl:gap-6">

          {/* Logo */}
          <Link href="/" className="shrink-0">
            <Image
              src="/full_logo_light.png"
              alt="Law Office of Yu Mi Kim-Reynolds — Criminal Defense Attorney"
              width={364}
              height={193}
              priority
              className="h-16 w-auto"
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-3 xl:gap-7">
            <Link href="/" className="text-sm font-medium text-[#222222] hover:text-[#C7A84F] transition-colors">Home</Link>
            <Link href="/about" className="text-sm font-medium text-[#222222] hover:text-[#C7A84F] transition-colors">About</Link>
            <Link href="/team" className="text-sm font-medium text-[#222222] hover:text-[#C7A84F] transition-colors whitespace-nowrap">Our Team</Link>
            <Dropdown label="Criminal Defense" links={criminalLinks} />
            <Dropdown label="Child Support Defense" links={childSupportLinks} />
            <Link href="/limited-scope" className="text-sm font-medium text-[#222222] hover:text-[#C7A84F] transition-colors whitespace-nowrap">Limited-Scope</Link>
            <Dropdown label="Resources" links={resourceLinks} />
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <a href={siteConfig.phoneHref}
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 bg-[#0F172A] text-white text-sm font-semibold rounded-[6px] hover:bg-[#1a2744] transition-colors">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              Call Now
            </a>
            <Link href="/contact"
              className="hidden md:inline-flex px-4 py-2 border border-[#C7A84F] text-[#C7A84F] text-sm font-semibold rounded-[6px] hover:bg-[#C7A84F] hover:text-[#0F172A] transition-all">
              Consultation
            </Link>
            <button onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-1.5 text-[#0F172A]" aria-label="Toggle menu">
              {menuOpen
                ? <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                : <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
              }
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden border-t border-[#E5E7EB] bg-white">
          <div className="max-w-[1200px] mx-auto px-4 py-4 space-y-1">
            <Link href="/" onClick={() => setMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-[#0F172A] border-b border-[#E5E7EB]">Home</Link>
            <Link href="/about" onClick={() => setMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-[#0F172A] border-b border-[#E5E7EB]">About</Link>
            <Link href="/team" onClick={() => setMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-[#0F172A] border-b border-[#E5E7EB]">Our Team</Link>
            <Dropdown label="Criminal Defense" links={criminalLinks} mobile onClose={() => setMenuOpen(false)} />
            <Dropdown label="Child Support Defense" links={childSupportLinks} mobile onClose={() => setMenuOpen(false)} />
            <Link href="/limited-scope" onClick={() => setMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-[#0F172A] border-b border-[#E5E7EB]">Limited-Scope Representation</Link>
            <Dropdown label="Resources" links={resourceLinks} mobile onClose={() => setMenuOpen(false)} />
            <Link href="/contact" onClick={() => setMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-[#0F172A] border-b border-[#E5E7EB]">Contact</Link>
            <div className="pt-4 flex flex-col gap-2">
              <a href={siteConfig.phoneHref}
                className="flex items-center justify-center gap-2 py-3 bg-[#0F172A] text-white font-bold rounded-[6px]">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Call {siteConfig.phone}
              </a>
              <Link href="/contact" onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center py-3 border border-[#C7A84F] text-[#C7A84F] font-semibold rounded-[6px]">
                Request Consultation
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
