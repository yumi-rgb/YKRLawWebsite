import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/siteConfig'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  alternates: { canonical: '/limited-scope/' },
  title: 'Limited-Scope Criminal Defense Representation | Northeast Ohio',
  description:
    'The Law Office of Yu Mi Kim-Reynolds offers limited-scope legal representation for defined parts of a criminal case when appropriate. Serving Medina County and Northeast Ohio.',
}

export default function LimitedScopePage() {
  return (
    <>
      <section className="bg-[#0F172A] py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4">
          <p className="text-[#C7A84F] text-xs font-semibold uppercase tracking-[0.15em] mb-3">Services</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white leading-tight mb-5">
            Limited-Scope Criminal Defense Representation in Northeast Ohio
          </h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed">
            Not every legal situation requires full representation from start to finish. In some cases,
            a person may need assistance with a specific issue, hearing, or stage of a case.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 space-y-12">

          <div>
            <h2 className="font-serif text-2xl md:text-3xl text-[#0F172A] mb-3">What is limited-scope representation?</h2>
            <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
            <div className="space-y-4 text-[#222222] leading-relaxed">
              <p>
                Limited-scope representation — also called unbundled legal services — means the attorney
                assists with specific, defined parts of a case, rather than handling the entire matter
                from beginning to end. The scope of representation is clearly outlined in advance, and
                the client retains responsibility for other aspects of the case.
              </p>
              <p>
                The Law Office of Yu Mi Kim-Reynolds offers limited-scope representation for clients
                in Medina County, Wayne County, and surrounding Northeast Ohio courts when appropriate.
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-serif text-2xl md:text-3xl text-[#0F172A] mb-3">Examples of limited-scope services</h2>
            <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
            <p className="text-[#222222] leading-relaxed mb-5">
              Depending on the situation, limited-scope assistance may include:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                'Reviewing charges, evidence, or court paperwork',
                'Preparing for an arraignment or specific hearing',
                'Advising on legal strategy or next steps',
                'Assistance with motions or filings',
                'Guidance regarding warrants or missed court appearances',
                'Reviewing a plea agreement or proposed resolution',
              ].map(item => (
                <div key={item} className="flex items-start gap-3 bg-[#FAFAFA] border border-[#E5E7EB] rounded-[10px] p-4">
                  <span className="text-[#C7A84F] mt-0.5 shrink-0">→</span>
                  <span className="text-sm text-[#222222]">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-serif text-2xl md:text-3xl text-[#0F172A] mb-3">When limited-scope services may be appropriate</h2>
            <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
            <div className="space-y-4 text-[#222222] leading-relaxed">
              <p>
                Limited-scope representation may be appropriate when a client needs help with a
                specific issue, when a case is at an early stage and advice is needed before making
                decisions, or when a person is trying to understand their options before committing
                to full representation.
              </p>
              <p>
                Not all cases are suitable for limited representation. Criminal cases can involve
                serious consequences, and some matters require continuous representation to protect
                the client's rights effectively throughout the process.
              </p>
            </div>
          </div>

          <div className="bg-[#FAFAFA] border border-[#E5E7EB] rounded-[16px] p-6">
            <h3 className="font-serif text-lg text-[#0F172A] mb-3">Important considerations</h3>
            <p className="text-[#222222] text-sm leading-relaxed mb-3">
              Because criminal cases can involve serious consequences, limited-scope representation is
              offered only when appropriate and when the scope can be clearly defined. In some situations,
              full representation may be recommended based on the circumstances of the case.
            </p>
            <p className="text-[#6B7280] text-sm leading-relaxed">
              A limited-scope arrangement is formalized in a written agreement that defines exactly
              what the attorney will and will not be handling.
            </p>
          </div>

          <div className="bg-[#0F172A] rounded-[16px] p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div>
                <h3 className="font-serif text-xl text-white mb-3">Need assistance with a specific issue?</h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  If you are seeking assistance with a specific issue or stage of a case, contact the
                  Law Office of Yu Mi Kim-Reynolds to discuss whether limited-scope representation is
                  appropriate for your situation.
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
