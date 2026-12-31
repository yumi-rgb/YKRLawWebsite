import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { siteConfig } from '@/lib/siteConfig'

export const metadata: Metadata = {
  alternates: { canonical: '/about/' },
  title: 'About Yu Mi Kim-Reynolds | Medina Ohio Defense Attorney',
  description:
    'Yu Mi Kim-Reynolds is an Ohio criminal defense attorney serving Medina County, Wayne County, and Northeast Ohio. Background in engineering, business, and law. University of Akron School of Law.',
}

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#0F172A] py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4">
          <p className="text-[#C7A84F] text-xs font-semibold uppercase tracking-[0.15em] mb-3">About</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white leading-tight">
            Yu Mi Kim-Reynolds
          </h1>
          <p className="text-white/60 text-lg mt-3">Criminal Defense Attorney · Northeast Ohio</p>
          <p className="text-[#C7A84F] text-base mt-2">
            Chair, Criminal Law Section, Medina County Bar Association
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              <div className="rounded-[16px] overflow-hidden border border-[#E5E7EB] shadow-[0_2px_8px_rgba(15,23,42,0.06)]">
                <Image
                  src="/attorney-photo.jpg"
                  alt="Yu Mi Kim-Reynolds — Criminal Defense Attorney, Medina Ohio"
                  width={480}
                  height={600}
                  className="w-full h-full object-cover object-top"
                  priority
                />
              </div>

              <div className="bg-[#FAFAFA] border border-[#E5E7EB] rounded-[10px] p-5 space-y-3 text-sm">
                <h4 className="font-semibold text-[#0F172A] text-xs uppercase tracking-widest mb-3">Contact</h4>
                <a href={siteConfig.phoneHref} className="flex items-center gap-2 text-[#0F172A] hover:text-[#C7A84F] transition-colors font-medium">
                  <svg className="w-3.5 h-3.5 text-[#C7A84F]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  {siteConfig.phone}
                </a>
                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 text-[#0F172A] hover:text-[#C7A84F] transition-colors">
                  <svg className="w-3.5 h-3.5 text-[#C7A84F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {siteConfig.email}
                </a>
              </div>

              <div className="flex flex-col gap-2">
                <a href={siteConfig.phoneHref}
                  className="flex items-center justify-center gap-2 py-3 bg-[#0F172A] text-white font-semibold rounded-[6px] hover:bg-[#1a2744] transition-colors text-sm">
                  Call Now
                </a>
                <Link href="/contact"
                  className="flex items-center justify-center py-3 border border-[#C7A84F] text-[#C7A84F] font-semibold rounded-[6px] hover:bg-[#C7A84F] hover:text-[#0F172A] transition-all text-sm">
                  Request Consultation
                </Link>
              </div>
            </div>

            {/* Main bio */}
            <div className="lg:col-span-2 space-y-6 text-[#222222] leading-relaxed">
              <div>
                <h2 className="font-serif text-2xl text-[#0F172A] mb-4">Background &amp; Practice</h2>
                <div className="w-10 h-0.5 bg-[#C7A84F] mb-6"></div>
              </div>

              <p>
                Yu Mi Kim-Reynolds came to criminal defense as a chemical engineer with an MBA. Engineers
                are trained to test the data before trusting the conclusion, and she reads a police report,
                a breath-test result, or a lab report the same way: what was measured, how, and whether the
                method holds up.
              </p>

              <p>
                Today she represents people facing criminal charges and related matters in Medina County,
                Wayne County, and surrounding Northeast Ohio courts.
              </p>

              <p>
                Being charged with a crime can be confusing and stressful. Many clients come to the
                legal system with little prior experience and uncertainty about what will happen next.
                Yu Mi Kim-Reynolds focuses on helping clients understand their situation clearly and
                navigate the process with practical, straightforward guidance.
              </p>

              <p>
                Her approach to criminal defense begins with careful analysis of the facts. Every case
                involves details that matter — how the investigation occurred, what evidence exists, and
                how the legal process is unfolding. A thoughtful review of these issues allows for
                informed decisions about how to proceed.
              </p>

              <p>
                Yu Mi Kim-Reynolds represents clients in a range of criminal matters, including OVI / DUI,
                domestic violence, drug offenses, assault allegations, theft offenses, probation violations,
                warrants, and enforcement-related cases such as felony non-support of dependents and
                child support contempt proceedings.
              </p>

              <div>
                <h3 className="font-serif text-xl text-[#0F172A] mb-3 mt-6">Education</h3>
                <ul className="space-y-2 text-sm">
                  {[
                    ['Juris Doctor', 'The University of Akron School of Law'],
                    ['Master of Business Administration', 'Illinois State University'],
                    ['Bachelor of Science, Chemical Engineering', 'Purdue University'],
                  ].map(([degree, school]) => (
                    <li key={school} className="flex gap-3">
                      <span className="text-[#C7A84F] mt-1 shrink-0">·</span>
                      <span><strong className="text-[#0F172A]">{degree}</strong> — {school}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-[#6B7280] text-sm leading-relaxed">
                Her academic background — in engineering, business, and law — contributes to a
                structured and analytical approach to reviewing evidence and evaluating legal issues.
              </p>

              <div>
                <h3 className="font-serif text-xl text-[#0F172A] mb-3 mt-6">Admissions &amp; Memberships</h3>
                <ul className="space-y-2 text-sm">
                  {[
                    'Admitted to practice in Ohio',
                    'Admitted to the United States District Court for the Northern District of Ohio',
                    'Medina County Bar Association',
                    'Wayne County Bar Association',
                  ].map(item => (
                    <li key={item} className="flex gap-3">
                      <span className="text-[#C7A84F] mt-1 shrink-0">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-serif text-xl text-[#0F172A] mb-3 mt-6">Boards &amp; Leadership</h3>
                <ul className="space-y-2 text-sm">
                  {[
                    'Chair, Criminal Law Section, Medina County Bar Association',
                    'Member, Medina County Law Library Resources Board',
                    'Member, Medina County Recovery Court (drug court) Program Advisory Board',
                  ].map(item => (
                    <li key={item} className="flex gap-3">
                      <span className="text-[#C7A84F] mt-1 shrink-0">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-serif text-xl text-[#0F172A] mb-3 mt-6">Office Location</h3>
                <p className="text-sm text-[#6B7280]">
                  The Law Office of Yu Mi Kim-Reynolds is located in Medina, Ohio, and represents
                  clients throughout Northeast Ohio, including Medina County, Wayne County, Summit
                  County, and surrounding courts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
