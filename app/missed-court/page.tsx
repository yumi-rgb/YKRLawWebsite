import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/siteConfig'

export const metadata: Metadata = {
  alternates: { canonical: '/missed-court/' },
  title: 'What To Do If You Missed Court in Ohio',
  description:
    'Missed a court date in Ohio? A bench warrant has likely been issued. Here is what happens next and what you should do immediately. Medina County criminal defense.',
}

export default function MissedCourtPage() {
  return (
    <>
      <section className="bg-[#0F172A] py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4">
          <p className="text-[#C7A84F] text-xs font-semibold uppercase tracking-[0.15em] mb-3">Resource</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white leading-tight mb-4">
            What To Do If You Missed Court in Ohio
          </h1>
          <p className="text-white/60 text-lg max-w-xl">
            Missing a court date is serious, but acting quickly improves the outcome significantly.
          </p>
        </div>
      </section>

      <section className="bg-red-700 py-4">
        <div className="max-w-[1200px] mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white font-semibold text-sm text-center sm:text-left">
            A bench warrant has likely been issued. You can be arrested at any time. Call immediately.
          </p>
          <a href={siteConfig.phoneHref} className="shrink-0 bg-white text-red-700 font-bold px-5 py-2 rounded text-sm hover:bg-red-50 transition-colors">
            Call Now
          </a>
        </div>
      </section>

      <section className="bg-white py-16 pb-24 md:pb-16">
        <div className="max-w-3xl mx-auto px-4 space-y-10 text-[#222222] leading-relaxed">

          <div>
            <h2 className="font-serif text-2xl text-[#0F172A] mb-3">What happens when you miss a court date?</h2>
            <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
            <p className="mb-4">
              When you fail to appear for a required court date in Ohio, the judge almost always
              issues a <strong>bench warrant</strong> — sometimes called a "failure to appear" warrant.
              This happens quickly, often on the same day as the missed appearance.
            </p>
            <p>
              A bench warrant is an order authorizing law enforcement to arrest you and bring you
              before the court. Unlike some other types of warrants, police are not necessarily
              dispatched to find you immediately — but the warrant is active and discoverable during
              any law enforcement encounter: a traffic stop, a background check, or a visit to
              a courthouse for any reason.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-[#0F172A] mb-3">What you should do immediately</h2>
            <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
            <ol className="space-y-5">
              {[
                ['Do not ignore it', 'Bench warrants do not go away. They do not expire. The longer you wait, the more likely a routine situation becomes an arrest, and the more negatively the court views the failure to appear.'],
                ['Do not try to handle it alone', 'Appearing at the courthouse unrepresented to address a warrant puts you at a disadvantage. Courts and prosecutors treat unrepresented defendants differently, and you may be detained on the spot.'],
                ['Contact an attorney immediately', 'An attorney can contact the court, file the appropriate motion to recall the warrant, and arrange a new court date. This process often allows the warrant to be recalled before you appear in person — significantly reducing the risk of detention.'],
                ['Gather documentation if you have it', 'If there is an explanation for the missed date — a medical emergency, a hospitalization, a mix-up about the date or location, or another emergency — collect that documentation now. Courts do distinguish between willful non-appearance and circumstances beyond a person\'s control.'],
              ].map(([title, desc], i) => (
                <li key={title} className="flex gap-4">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-[#0F172A] text-[#C7A84F] font-bold text-xs flex items-center justify-center mt-0.5">{i + 1}</span>
                  <div>
                    <p className="font-semibold text-[#0F172A] mb-1">{title}</p>
                    <p className="text-[#6B7280] text-sm leading-relaxed">{desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-[#0F172A] mb-3">What if it happened a long time ago?</h2>
            <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
            <p className="mb-4">
              Warrants from years ago are still active and can be discovered at any time. Many people
              do not realize they have an outstanding warrant until they are stopped for something
              unrelated. The fact that time has passed does not reduce the legal risk — it can
              actually make an unplanned arrest more likely if you continue to interact with the
              public in any way that involves law enforcement.
            </p>
            <p>
              Addressing an old warrant proactively, through an attorney, is almost always a better
              outcome than being arrested unexpectedly.
            </p>
          </div>

          <div className="bg-[#FAFAFA] border border-[#E5E7EB] rounded-[16px] p-6 flex flex-col sm:flex-row items-center justify-between gap-5">
            <div>
              <p className="font-serif text-[#0F172A] text-lg mb-1">Missed a court date in Medina or Wayne County?</p>
              <p className="text-sm text-[#6B7280]">Call now. The sooner you act, the more control you have over how this resolves.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a href={siteConfig.phoneHref} className="px-5 py-2.5 bg-[#0F172A] text-white font-semibold rounded-[6px] text-sm hover:bg-[#1a2744] transition-colors text-center">
                Call {siteConfig.phone}
              </a>
              <Link href="/contact" className="px-5 py-2.5 border border-[#C7A84F] text-[#C7A84F] font-semibold rounded-[6px] text-sm hover:bg-[#C7A84F] hover:text-[#0F172A] transition-all text-center">
                Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
