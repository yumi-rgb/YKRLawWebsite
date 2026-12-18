import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/siteConfig'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  alternates: { canonical: '/bench-warrants/' },
  title: 'Bench Warrants & Missed Court Dates | Medina Ohio Criminal Defense',
  description:
    'Active bench warrant or missed court date in Medina or Wayne County Ohio? Act now — warrants mean you can be arrested at any time. Call the Law Office of Yu Mi Kim-Reynolds.',
}

export default function BenchWarrantsPage() {
  return (
    <>
      <section className="bg-[#0F172A] py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4">
          <p className="text-[#C7A84F] text-xs font-semibold uppercase tracking-[0.15em] mb-3">Criminal Defense</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white leading-tight mb-5">
            Bench Warrants and Missed Court Dates
          </h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed mb-8">
            An active bench warrant means you can be arrested at any time — during a traffic stop,
            at work, or at home. Warrants do not expire. The sooner you address it, the more control
            you have over how it resolves.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={siteConfig.phoneHref} className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#C7A84F] text-[#0F172A] font-bold rounded-[6px] hover:brightness-110 transition-all">
              Call Now — {siteConfig.phone}
            </a>
            <Link href="/contact" className="inline-flex items-center justify-center px-6 py-3 border border-white/30 text-white font-semibold rounded-[6px] hover:border-[#C7A84F] hover:text-[#C7A84F] transition-all">
              Request Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Urgency strip */}
      <section className="bg-red-700 py-4">
        <div className="max-w-[1200px] mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white font-semibold text-sm text-center sm:text-left">
            If you have an active warrant, you can be arrested at any time. Contact the office immediately.
          </p>
          <a href={siteConfig.phoneHref} className="shrink-0 bg-white text-red-700 font-bold px-5 py-2 rounded text-sm hover:bg-red-50 transition-colors">
            Call Now
          </a>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 space-y-12">

          <div>
            <h2 className="font-serif text-2xl md:text-3xl text-[#0F172A] mb-3">What is a bench warrant?</h2>
            <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
            <div className="space-y-4 text-[#222222] leading-relaxed">
              <p>
                A bench warrant is issued by a judge when someone fails to appear for a required
                court date. It authorizes law enforcement to arrest you wherever you are found.
                Unlike an arrest warrant that prompts active investigation, a bench warrant is
                triggered automatically by any law enforcement encounter — a routine traffic stop,
                a call from a neighbor, or a visit from an officer.
              </p>
              <p>
                Many people have warrants they do not know about — from old tickets, missed court
                dates years ago, or cases they believed were resolved. A warrant check can be done
                through the court system or through an attorney.
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-serif text-2xl md:text-3xl text-[#0F172A] mb-3">Common questions about warrants</h2>
            <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
            <div className="space-y-5">
              {[
                ['Will police come to my house for a bench warrant?',
                  'Not always immediately — but they can. Law enforcement often discovers warrants during routine stops. If you have an active warrant, you are at risk any time you have contact with police.'],
                ['Can I just show up to court to clear the warrant?',
                  'You can — but showing up unrepresented to address a warrant can result in immediate detention and unfavorable bond conditions. Having an attorney present makes a meaningful difference in how the situation is resolved.'],
                ['What if I missed my court date by accident?',
                  'Courts see missed appearances regularly. An attorney can contact the court, get the warrant recalled, and arrange a new date. This approach typically leads to significantly better outcomes than waiting to be arrested.'],
                ['Does the warrant ever go away on its own?',
                  'No. Bench warrants do not expire and are not dismissed simply because time has passed. The only way to address a warrant is to take action through the court.'],
                ['What if the warrant is from another Ohio county?',
                  'Warrants from other counties are still active and can be executed in Medina or Wayne County. We can help you understand the scope of any warrant and how to address it.'],
              ].map(([q, a]) => (
                <div key={q} className="bg-[#FAFAFA] border border-[#E5E7EB] rounded-[10px] p-5">
                  <h4 className="font-semibold text-[#0F172A] mb-2 text-sm">{q}</h4>
                  <p className="text-sm text-[#6B7280] leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-serif text-2xl md:text-3xl text-[#0F172A] mb-3">What to do right now</h2>
            <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
            <ol className="space-y-4">
              {[
                ['Do not wait', 'Warrants do not resolve on their own. Waiting makes the situation worse and reduces your options.'],
                ['Do not try to handle it alone', 'Appearing at the courthouse without an attorney to address a warrant puts you at a disadvantage. Courts treat unrepresented defendants differently.'],
                ['Gather any relevant documentation', 'If there is an explanation for the missed court date — medical records, documentation of an address change, proof of other circumstances — collect that information now.'],
                ['Call the office immediately', 'The office can assess your situation, determine the scope of the warrant, and help you take steps to resolve it on the best available terms.'],
              ].map(([title, desc], i) => (
                <li key={title} className="flex gap-4">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-[#0F172A] text-[#C7A84F] font-bold text-xs flex items-center justify-center mt-0.5">{i + 1}</span>
                  <div>
                    <p className="font-semibold text-[#0F172A] mb-1 text-sm">{title}</p>
                    <p className="text-sm text-[#6B7280] leading-relaxed">{desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-[#0F172A] rounded-[16px] p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div>
                <h3 className="font-serif text-xl text-white mb-3">Active warrant in Medina or Wayne County?</h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  Call immediately or submit a request. Serving Medina County, Wayne County,
                  Summit County, and surrounding Northeast Ohio courts.
                </p>
                <a href={siteConfig.phoneHref} className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C7A84F] text-[#0F172A] font-bold rounded-[6px] text-sm hover:brightness-110 transition-all">
                  Call Now — {siteConfig.phone}
                </a>
              </div>
              <div className="bg-white rounded-[10px] p-6">
                <ContactForm compact />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
