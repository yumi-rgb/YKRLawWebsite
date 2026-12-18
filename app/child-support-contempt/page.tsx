import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/siteConfig'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  alternates: { canonical: '/child-support-contempt/' },
  title: 'Child Support Contempt Defense | Medina & Wayne County Ohio',
  description:
    'Facing child support contempt proceedings in Medina County or Wayne County Ohio? Understand the process and your options. Call the Law Office of Yu Mi Kim-Reynolds.',
}

export default function ChildSupportContemptPage() {
  return (
    <>
      <section className="bg-[#0F172A] py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4">
          <p className="text-[#C7A84F] text-xs font-semibold uppercase tracking-[0.15em] mb-3">Child Support Enforcement Defense</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white leading-tight mb-5">
            Child Support Contempt Proceedings in Northeast Ohio
          </h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed mb-8">
            Child support cases sometimes lead to contempt proceedings when the court believes a
            support order has not been followed. These cases are handled in domestic relations or
            family courts and can result in serious consequences if not addressed properly.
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
            <h2 className="font-serif text-2xl md:text-3xl text-[#0F172A] mb-3">What is contempt of court?</h2>
            <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
            <div className="space-y-4 text-[#222222] leading-relaxed">
              <p>
                Contempt of court occurs when the court determines that a person has failed to comply
                with a court order, such as a child support order. Contempt actions may be filed by
                the other parent, the child support enforcement agency, or by the court itself.
              </p>
              <p>
                Unlike felony non-support, which is a criminal matter, contempt proceedings are
                typically civil but can still result in incarceration. The court's goal is usually
                compliance, not punishment — but if the order continues to be violated, the consequences
                can escalate.
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-serif text-2xl md:text-3xl text-[#0F172A] mb-3">Possible consequences</h2>
            <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
            <div className="space-y-4 text-[#222222] leading-relaxed">
              <p>
                If the court finds a person in contempt, it may impose penalties such as payment plans
                toward arrears, additional financial obligations, probation conditions, or possible jail
                time if the court order continues to be violated.
              </p>
              <p>
                Often the court provides an opportunity to resolve the issue through compliance with
                certain conditions — for instance, entering into a payment plan or bringing the account
                current within a set period. How you present your situation to the court affects the
                outcome significantly.
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-serif text-2xl md:text-3xl text-[#0F172A] mb-3">Issues that often arise in contempt cases</h2>
            <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
            <div className="space-y-4 text-[#222222] leading-relaxed">
              <p>
                Many people facing contempt proceedings are dealing with circumstances beyond their
                control — job loss or reduced income, medical problems, confusion about payment
                obligations, or disputes over support calculations.
              </p>
              <p>
                Presenting accurate information to the court about the circumstances that led to
                non-payment can be important. Courts distinguish between a person who is genuinely
                unable to pay and a person who is simply refusing to comply with an order.
              </p>
              <p>
                The Law Office of Yu Mi Kim-Reynolds assists individuals dealing with child support
                contempt matters in courts throughout Northeast Ohio, including Medina County and
                Wayne County.
              </p>
            </div>
          </div>

          <div className="bg-[#FAFAFA] border border-[#E5E7EB] rounded-[16px] p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div>
                <h3 className="font-serif text-xl text-[#0F172A] mb-3">Facing a contempt proceeding?</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed mb-5">
                  If you are dealing with a child support contempt case in Medina County, Wayne County,
                  or surrounding courts, contact the office to discuss the situation and possible
                  next steps.
                </p>
                <a href={siteConfig.phoneHref} className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0F172A] text-white font-bold rounded-[6px] text-sm hover:bg-[#1a2744] transition-all">
                  Call {siteConfig.phone}
                </a>
              </div>
              <div className="bg-white rounded-[10px] p-6 border border-[#E5E7EB]">
                <ContactForm compact />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
