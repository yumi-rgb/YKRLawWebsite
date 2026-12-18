import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/siteConfig'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  alternates: { canonical: '/felony-non-support/' },
  title: 'Felony Non-Support of Dependents Defense | Medina & Wayne County Ohio',
  description:
    'Charged with felony non-support of dependents in Ohio? Understand the charges, consequences, and your options. Serving Medina County, Wayne County, and Northeast Ohio.',
}

export default function FelonyNonSupportPage() {
  return (
    <>
      <section className="bg-[#0F172A] py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4">
          <p className="text-[#C7A84F] text-xs font-semibold uppercase tracking-[0.15em] mb-3">Child Support Enforcement Defense</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white leading-tight mb-5">
            Felony Non-Support of Dependents Defense in Northeast Ohio
          </h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed mb-8">
            In Ohio, failing to pay court-ordered child support can lead to criminal charges for
            non-support of dependents. What begins as a financial problem can quickly become a serious
            criminal case with potential felony consequences.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={siteConfig.phoneHref} className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#C7A84F] text-[#0F172A] font-bold rounded-[6px] hover:brightness-110 transition-all">
              Call {siteConfig.phone}
            </a>
            <Link href="/contact" className="inline-flex items-center justify-center px-6 py-3 border border-white/30 text-white font-semibold rounded-[6px] hover:border-[#C7A84F] hover:text-[#C7A84F] transition-all">
              Request Consultation
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 space-y-12">

          <div>
            <h2 className="font-serif text-2xl md:text-3xl text-[#0F172A] mb-3">What is felony non-support?</h2>
            <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
            <div className="space-y-4 text-[#222222] leading-relaxed">
              <p>
                Under Ohio law, a person may be charged with non-support of dependents if they fail
                to provide court-ordered child support for a significant period of time. These charges
                often arise after a long period of unpaid support, missed payments under a court order,
                enforcement action by the child support enforcement agency, or referral of the case
                for criminal prosecution.
              </p>
              <p>
                In some situations, the offense may be charged as a felony, depending on the length
                of time and circumstances involved. A fifth-degree felony is possible when support
                has not been paid for a cumulative period of 26 out of 104 weeks, or when the arrearage
                reaches a certain threshold.
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-serif text-2xl md:text-3xl text-[#0F172A] mb-3">Possible consequences</h2>
            <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {['Felony criminal record', 'Probation or community control', 'Restitution for unpaid support',
                'Possible jail or prison sentence', 'Long-term financial and legal consequences',
                'Impact on employment and professional licensing'].map(item => (
                <div key={item} className="flex items-start gap-3 bg-[#FAFAFA] border border-[#E5E7EB] rounded-[10px] p-4">
                  <span className="text-[#C7A84F] mt-0.5 shrink-0">→</span>
                  <span className="text-sm text-[#222222]">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-serif text-2xl md:text-3xl text-[#0F172A] mb-3">Important issues in these cases</h2>
            <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
            <div className="space-y-4 text-[#222222] leading-relaxed">
              <p>
                Non-support cases often involve complex circumstances that matter to the outcome.
                Changes in employment or income, health problems, misunderstandings about support
                obligations, disputes about payments or arrears, and genuine efforts to catch up on
                payments are all relevant to how the case unfolds.
              </p>
              <p>
                A careful review of the history of the support order, the payment record, the
                circumstances during the period in question, and any documentation of good-faith
                efforts is often essential to building an effective defense or presenting mitigating
                circumstances to the court.
              </p>
              <p>
                The Law Office of Yu Mi Kim-Reynolds represents individuals charged with non-support
                of dependents in Medina County, Wayne County, and surrounding Northeast Ohio courts.
              </p>
            </div>
          </div>

          <div className="bg-[#0F172A] rounded-[16px] p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div>
                <h3 className="font-serif text-xl text-white mb-3">Charged with felony non-support?</h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  If you have been charged with felony non-support or believe charges may be filed,
                  contact the office to discuss your situation. Serving Medina County, Wayne County,
                  and surrounding Northeast Ohio courts.
                </p>
                <a href={siteConfig.phoneHref} className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C7A84F] text-[#0F172A] font-bold rounded-[6px] text-sm hover:brightness-110 transition-all">
                  Call {siteConfig.phone}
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
