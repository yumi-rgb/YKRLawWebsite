import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { siteConfig } from '@/lib/siteConfig'
import ContactForm from '@/components/ContactForm'
import FaqAccordion from '@/components/FaqAccordion'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  title: 'Yu Mi Kim-Reynolds | Criminal Defense Attorney, Medina OH',
  description:
    'Experienced criminal defense representation in Medina County, Wayne County, and Northeast Ohio. OVI/DUI, domestic violence, drug charges, warrants, and more. Call (330) 331-9172.',
}

const practiceCards = [
  { title: 'OVI / DUI', href: '/ovi-dui',
    desc: 'License suspension and criminal penalties begin immediately after arrest. Time matters.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> },
  { title: 'Domestic Violence', href: '/domestic-violence',
    desc: 'Protection orders, criminal charges, and consequences for employment and family.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path d="M9 22V12h6v10"/></svg> },
  { title: 'Drug Charges', href: '/drug-charges',
    desc: 'Possession to trafficking. Search and seizure issues often determine the outcome.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg> },
  { title: 'Assault & Violent Offenses', href: '/assault-violent-offenses',
    desc: 'Charge level and context both matter. Self-defense and evidence issues are critical.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> },
  { title: 'Theft Offenses', href: '/theft-property-crimes',
    desc: 'The value of the property determines the charge level — from misdemeanor to felony.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg> },
  { title: 'Probation Violations', href: '/probation-violations-warrants',
    desc: 'A violation hearing can result in incarceration. Representation matters here.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="12" y2="17"/></svg> },
  { title: 'Bench Warrants / Missed Court', href: '/bench-warrants',
    desc: 'An active warrant means you can be arrested at any time. Act now.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg> },
  { title: 'Felony Non-Support', href: '/felony-non-support',
    desc: 'Missed child support payments can lead to felony criminal charges in Ohio.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg> },
  { title: 'Child Support Contempt', href: '/child-support-contempt',
    desc: 'Contempt proceedings can result in jail time. Understanding your options matters.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg> },
  { title: 'Appeals / Post-Conviction', href: '/appeals',
    desc: 'If something went wrong at trial, post-conviction options may still be available.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/></svg> },
]

const faqs = [
  { q: 'Should I talk to the police?',
    a: 'No. You have a constitutional right to remain silent and you should use it. Tell the officer you are invoking your right to remain silent and would like to speak with an attorney. Anything you say — even something that sounds harmless — can be used against you. Wait until you have spoken with a lawyer.' },
  { q: 'What happens at my first court appearance?',
    a: 'Your first appearance is typically an arraignment, where the charges are formally read and you enter a plea. Bond is also addressed at this stage. In most cases, entering a not guilty plea at arraignment is appropriate — it preserves your options while your attorney reviews the case.' },
  { q: 'Do I need a lawyer for a misdemeanor charge?',
    a: 'Yes. Even a misdemeanor conviction stays on your criminal record and can affect employment, housing, professional licenses, and immigration status. Getting legal guidance early — before you plead — matters, even for charges that may seem minor.' },
  { q: 'What if I missed a court date?',
    a: 'A bench warrant is likely already issued. Warrants do not expire, and you can be arrested at any time during a routine traffic stop or otherwise. Contact the office as soon as possible — an attorney can often get the warrant recalled and a new date scheduled, which puts you in a much better position than waiting to be arrested.' },
  { q: 'Can I hire a lawyer for only part of my case?',
    a: 'In some situations, yes. The Law Office of Yu Mi Kim-Reynolds offers limited-scope representation for defined parts of a case when appropriate. This may include reviewing charges, preparing for a hearing, or advising on next steps. Not all cases are suited for limited representation — this is handled on a case-by-case basis.' },
]

export default function HomePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="bg-[#0F172A] py-8 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-4 lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14 lg:items-center">
          <div className="max-w-2xl">
            {/* Photo and name, phone and tablet */}
            <div className="flex items-center gap-4 mb-6 lg:hidden">
              <Image
                src="/attorney-photo.jpg"
                alt="Yu Mi Kim-Reynolds — Criminal Defense Attorney, Medina Ohio"
                width={480}
                height={600}
                priority
                className="w-28 h-36 shrink-0 rounded-[10px] object-cover object-top border border-white/15"
              />
              <div>
                <p className="font-serif text-xl text-white leading-snug">Yu Mi Kim-Reynolds</p>
                <p className="text-white/70 text-sm leading-snug mt-1.5">
                  Chair, Criminal Law Section, Medina County Bar Association
                </p>
              </div>
            </div>
            <p className="hidden sm:block text-[#C7A84F] text-xs font-semibold uppercase tracking-[0.15em] mb-5">
              Criminal Defense · Medina County · Northeast Ohio
            </p>
            <h1 className="font-serif text-3xl md:text-5xl lg:text-[3.25rem] text-white leading-[1.2] mb-6">
              Charged with a crime in Medina County or Northeast Ohio?
            </h1>
            <p className="text-white/80 text-base md:text-lg leading-relaxed mb-8 max-w-xl">
              Yu Mi Kim-Reynolds came to criminal defense as a chemical engineer with an MBA. Engineers
              are trained to test the data before trusting the conclusion, and she reads a police report,
              a breath-test result, or a lab report the same way: what was measured, how, and whether the
              method holds up.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <a href={siteConfig.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#C7A84F] text-[#0F172A] font-bold rounded-[6px] hover:brightness-110 transition-all shadow-[0_8px_24px_rgba(15,23,42,0.10)]">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Call {siteConfig.phone}
              </a>
              <Link href="/contact"
                className="inline-flex items-center justify-center px-7 py-3.5 border border-white/30 text-white font-semibold rounded-[6px] hover:border-[#C7A84F] hover:text-[#C7A84F] transition-all">
                Request Consultation
              </Link>
            </div>

            <p className="text-white/60 text-sm leading-relaxed mb-4 max-w-xl">
              The Law Office of Yu Mi Kim-Reynolds represents individuals facing criminal charges,
              warrants, and enforcement proceedings in courts throughout Northeast Ohio.
            </p>
            <p className="text-white/40 text-sm">
              Confidential consultations.&ensp;·&ensp;Clear guidance.&ensp;·&ensp;Local court experience.
            </p>
          </div>

          {/* Photo and name, desktop */}
          <div className="hidden lg:block">
            <Image
              src="/attorney-photo.jpg"
              alt="Yu Mi Kim-Reynolds — Criminal Defense Attorney, Medina Ohio"
              width={480}
              height={600}
              priority
              className="w-full aspect-[4/5] rounded-[16px] object-cover object-top border border-white/15"
            />
            <p className="font-serif text-2xl text-white mt-5">Yu Mi Kim-Reynolds</p>
            <p className="text-white/70 text-sm leading-relaxed mt-1">
              Chair, Criminal Law Section, Medina County Bar Association
            </p>
          </div>
        </div>
      </section>

      {/* ── PRACTICE AREAS ───────────────────────────────────────────────── */}
      <section className="bg-[#FAFAFA] py-20">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="mb-10">
            <h2 className="font-serif text-3xl md:text-4xl text-[#0F172A] mb-3">What We Handle</h2>
            <div className="w-10 h-0.5 bg-[#C7A84F]"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {practiceCards.map(card => (
              <Link key={card.href} href={card.href}
                className="bg-white border border-[#E5E7EB] rounded-[10px] p-5 shadow-[0_2px_8px_rgba(15,23,42,0.06)] hover:shadow-[0_8px_24px_rgba(15,23,42,0.10)] hover:border-[#C7A84F]/40 transition-all group">
                <div className="text-[#0F172A]/40 group-hover:text-[#C7A84F] transition-colors mb-3">
                  {card.icon}
                </div>
                <h3 className="font-serif text-[#0F172A] text-base mb-2 group-hover:text-[#C7A84F] transition-colors leading-snug">
                  {card.title}
                </h3>
                <p className="text-xs text-[#6B7280] leading-relaxed">{card.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── LIMITED-SCOPE ────────────────────────────────────────────────── */}
      <section className="bg-white py-16 border-t border-[#E5E7EB]">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="max-w-2xl">
            <p className="text-[#C7A84F] text-xs font-semibold uppercase tracking-[0.15em] mb-3">
              Limited-Scope Representation
            </p>
            <h2 className="font-serif text-2xl md:text-3xl text-[#0F172A] mb-3">
              Targeted legal assistance for defined parts of a case
            </h2>
            <div className="w-10 h-0.5 bg-[#C7A84F] mb-5"></div>
            <p className="text-[#222222] leading-relaxed mb-4">
              In some situations, clients may need assistance with a specific part of a case
              rather than full representation.
            </p>
            <p className="text-[#222222] leading-relaxed mb-4">
              The Law Office of Yu Mi Kim-Reynolds offers limited-scope representation for defined
              legal tasks, depending on the circumstances. This may include reviewing a case or court
              documents, preparing for a specific hearing, advising on next steps, or assistance with
              filings or court procedures.
            </p>
            <p className="text-[#6B7280] text-sm mb-6">
              Limited-scope services are appropriate only in certain situations and are handled
              on a case-by-case basis.
            </p>
            <Link href="/limited-scope"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#0F172A] text-[#0F172A] text-sm font-semibold rounded-[6px] hover:bg-[#0F172A] hover:text-white transition-all">
              Learn About Limited-Scope Services
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── PAYMENT OPTIONS ──────────────────────────────────────────────── */}
      <section id="payment-options" className="bg-white py-16 border-t border-[#E5E7EB]">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="max-w-2xl">
            <p className="text-[#C7A84F] text-xs font-semibold uppercase tracking-[0.15em] mb-3">
              Payment Options
            </p>
            <h2 className="font-serif text-2xl md:text-3xl text-[#0F172A] mb-3">
              Pay over time with Affirm
            </h2>
            <div className="w-10 h-0.5 bg-[#C7A84F] mb-5"></div>
            <p className="text-[#222222] leading-relaxed mb-4">
              Clients can pay retainers and invoices online through LawPay by credit or debit card,
              eCheck, or Pay Later, which is financing through Affirm.
            </p>
            <ol className="list-decimal pl-5 space-y-2 text-[#222222] leading-relaxed mb-4">
              <li>Agree on the fee with our office first.</li>
              <li>Open the payment page on your own phone or computer and choose Pay Later.</li>
              <li>Apply with Affirm. If you are approved, review the terms before you accept.</li>
              <li>You make your payments to Affirm, not to our office.</li>
            </ol>
            <p className="text-[#6B7280] text-sm mb-6">
              Affirm is a separate company. It decides who is approved and sets the terms, and
              interest may apply. If you are not approved, you can pay another way.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={siteConfig.payRetainerUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-2.5 border border-[#0F172A] text-[#0F172A] text-sm font-semibold rounded-[6px] hover:bg-[#0F172A] hover:text-white transition-all">
                Pay a Retainer
              </a>
              <a href={siteConfig.payInvoiceUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-2.5 border border-[#0F172A] text-[#0F172A] text-sm font-semibold rounded-[6px] hover:bg-[#0F172A] hover:text-white transition-all">
                Pay an Invoice
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY THIS FIRM ────────────────────────────────────────────────── */}
      <section className="bg-[#FAFAFA] py-20 border-t border-[#E5E7EB]">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="mb-10">
            <h2 className="font-serif text-3xl md:text-4xl text-[#0F172A] mb-3">
              Why clients choose the Law Office of Yu Mi Kim-Reynolds
            </h2>
            <div className="w-10 h-0.5 bg-[#C7A84F]"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { title: 'Careful review of the facts',
                desc: 'Every case involves details that matter — how the investigation occurred, what evidence exists, and how the charges were brought. A thorough review shapes the entire defense.' },
              { title: 'Clear explanations of the process',
                desc: 'Criminal proceedings are unfamiliar territory for most clients. Each step of the process is explained clearly so you understand what is happening and why.' },
              { title: 'Practical legal strategy',
                desc: 'Defense strategy is based on the specific facts of the case, not on general assumptions. Realistic options are explained honestly, without overpromising.' },
              { title: 'Experience in local courts',
                desc: 'Regular appearances in Medina County, Wayne County, Summit County, and surrounding courts. Local experience is not incidental — it is part of effective representation.' },
            ].map(item => (
              <div key={item.title} className="bg-white border border-[#E5E7EB] rounded-[10px] p-6 shadow-[0_2px_8px_rgba(15,23,42,0.06)]">
                <div className="w-7 h-0.5 bg-[#C7A84F] mb-4"></div>
                <h3 className="font-serif text-[#0F172A] text-lg mb-3">{item.title}</h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ATTORNEY ─────────────────────────────────────────────────────── */}
      <section className="bg-white py-20 border-t border-[#E5E7EB]">
        <div className="max-w-[1200px] mx-auto px-4">
            <div className="max-w-2xl">
              <p className="text-[#C7A84F] text-xs font-semibold uppercase tracking-[0.15em] mb-3">The Attorney</p>
              <h2 className="font-serif text-3xl md:text-4xl text-[#0F172A] mb-4">Yu Mi Kim-Reynolds</h2>
              <div className="w-10 h-0.5 bg-[#C7A84F] mb-6"></div>
              <p className="text-[#222222] leading-relaxed mb-4">
                Yu Mi Kim-Reynolds is an Ohio criminal defense attorney representing clients in
                Medina County, Wayne County, and surrounding Northeast Ohio courts. She focuses on
                careful review of the facts, clear explanation of the legal process, and practical
                guidance for individuals facing criminal charges.
              </p>
              <p className="text-[#222222] leading-relaxed mb-6">
                She holds a degree in chemical engineering from Purdue University, an MBA from Illinois
                State University, and a law degree from The University of Akron School of Law.
              </p>
              <Link href="/about"
                className="inline-flex items-center gap-2 text-[#C7A84F] font-semibold text-sm hover:underline">
                Full biography
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
        </div>
      </section>

      {/* ── WHAT TO EXPECT ───────────────────────────────────────────────── */}
      <section className="bg-[#0F172A] py-20">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-3">
              What happens after you contact the office
            </h2>
            <div className="w-10 h-0.5 bg-[#C7A84F]"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { n: '01', title: 'Initial consultation',
                desc: 'Call or submit a request. The basics of your situation are reviewed and your options are explained clearly — before any commitment.' },
              { n: '02', title: 'Review of charges and evidence',
                desc: 'The police report, charges, evidence, and procedural history are examined. Details that appear minor can matter significantly.' },
              { n: '03', title: 'Court appearances and legal strategy',
                desc: 'From arraignment through hearings and motions, you are represented at each stage. Strategy is based on the specific facts of your case.' },
              { n: '04', title: 'Resolution of the case',
                desc: 'The best available outcome is pursued — whether through negotiation, motions, or trial. You make decisions with clear information.' },
            ].map(step => (
              <div key={step.n} className="bg-[#1a2744] border border-white/10 rounded-[10px] p-6">
                <p className="font-serif text-[#C7A84F] text-3xl font-bold mb-3 leading-none">{step.n}</p>
                <h3 className="text-white font-semibold text-sm mb-2">{step.title}</h3>
                <p className="text-white/50 text-xs leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COURTS SERVED ────────────────────────────────────────────────── */}
      <section className="bg-[#FAFAFA] py-16 border-b border-[#E5E7EB]">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0F172A] mb-3">Courts and Counties Served</h2>
            <div className="w-10 h-0.5 bg-[#C7A84F] mx-auto"></div>
          </div>
          <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
            {['Medina County', 'Wayne County', 'Summit County', 'Wadsworth', 'Wooster',
              'Brunswick', 'Cuyahoga Falls', 'Akron', 'Surrounding Northeast Ohio Courts'].map(loc => (
              <span key={loc}
                className="px-4 py-2 bg-white border border-[#E5E7EB] rounded-full text-sm text-[#0F172A] font-medium shadow-[0_2px_8px_rgba(15,23,42,0.06)]">
                {loc}
              </span>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link href="/courts-served" className="text-[#C7A84F] text-sm font-semibold hover:underline">
              View full list of courts →
            </Link>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <section className="bg-white py-20">
        <div className="max-w-3xl mx-auto px-4">
          <div className="mb-10">
            <h2 className="font-serif text-3xl md:text-4xl text-[#0F172A] mb-3">Common Questions</h2>
            <div className="w-10 h-0.5 bg-[#C7A84F]"></div>
          </div>
          <FaqAccordion items={faqs} />
          <div className="mt-8">
            <Link href="/faq" className="text-[#C7A84F] text-sm font-semibold hover:underline">
              See all frequently asked questions →
            </Link>
          </div>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────────────────────── */}
      <section id="contact" className="bg-[#FAFAFA] py-20 pb-28 md:pb-20 border-t border-[#E5E7EB]">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <p className="text-[#C7A84F] text-xs font-semibold uppercase tracking-[0.15em] mb-3">Contact</p>
              <h2 className="font-serif text-3xl md:text-4xl text-[#0F172A] mb-4">Talk to an attorney today</h2>
              <div className="w-10 h-0.5 bg-[#C7A84F] mb-6"></div>
              <p className="text-[#222222] leading-relaxed mb-8">
                If you have been charged, arrested, or believe you are under investigation, reach out now.
                The earlier you have legal guidance, the more options are available to you.
                All consultations are confidential.
              </p>
              <div className="space-y-4">
                {[
                  { icon: <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>,
                    fill: true, label: 'Phone', value: siteConfig.phone, href: siteConfig.phoneHref },
                  { icon: <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></>,
                    fill: false, label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
                ].map(item => (
                  <a key={item.label} href={item.href}
                    className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-[#0F172A]/5 flex items-center justify-center group-hover:bg-[#C7A84F]/10 transition-colors">
                      <svg className="w-4 h-4 text-[#C7A84F]" fill={item.fill ? 'currentColor' : 'none'} stroke={item.fill ? 'none' : 'currentColor'} viewBox="0 0 24 24">
                        {item.icon}
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-[#9CA3AF] uppercase tracking-wide">{item.label}</p>
                      <p className="font-medium text-[#0F172A] text-sm group-hover:text-[#C7A84F] transition-colors">{item.value}</p>
                    </div>
                  </a>
                ))}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#0F172A]/5 flex items-center justify-center">
                    <svg className="w-4 h-4 text-[#C7A84F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-[#9CA3AF] uppercase tracking-wide">Office</p>
                    <p className="text-sm text-[#0F172A]">{siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.stateShort}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white border border-[#E5E7EB] rounded-[16px] p-8 shadow-[0_2px_8px_rgba(15,23,42,0.06)]">
              <h3 className="font-serif text-xl text-[#0F172A] mb-6">Request a Consultation</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
