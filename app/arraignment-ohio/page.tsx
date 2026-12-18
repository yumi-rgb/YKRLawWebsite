import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/siteConfig'

export const metadata: Metadata = {
  alternates: { canonical: '/arraignment-ohio/' },
  title: 'What Happens at an Arraignment in Ohio?',
  description:
    'Arraignment in Ohio explained plainly. What it is, what happens, what plea to enter, and why having an attorney matters. Medina County and Northeast Ohio criminal defense.',
}

export default function ArraignmentPage() {
  return (
    <>
      <section className="bg-[#0F172A] py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4">
          <p className="text-[#C7A84F] text-xs font-semibold uppercase tracking-[0.15em] mb-3">Resource</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white leading-tight mb-4">
            What Happens at an Arraignment in Ohio?
          </h1>
          <p className="text-white/60 text-lg max-w-xl">
            A plain explanation of your first court appearance — what it is, what happens, and what you should do.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 pb-24 md:pb-16">
        <div className="max-w-3xl mx-auto px-4 space-y-10 text-[#222222] leading-relaxed">

          <div>
            <h2 className="font-serif text-2xl text-[#0F172A] mb-3">What is an arraignment?</h2>
            <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
            <p>
              An arraignment is your first formal court appearance after being charged with a crime.
              It is not a trial. No evidence is presented and no guilt is determined at this stage.
              The purpose of an arraignment is to formally notify you of the charges against you,
              ask how you plead, and address bond conditions.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-[#0F172A] mb-3">What happens at arraignment?</h2>
            <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
            <ol className="space-y-5">
              {[
                ['The charges are read aloud', 'The judge formally states the specific charges being brought against you. This is when you find out exactly what you are charged with under Ohio law.'],
                ['You enter a plea', 'You will be asked to plead guilty, not guilty, or no contest. In almost all cases, the correct initial plea is not guilty. Entering a not guilty plea preserves all of your options while your attorney reviews the case. Pleading guilty at arraignment — before you have seen the evidence — is almost never the right move.'],
                ['Bond is addressed', 'The judge decides whether to release you on your own recognizance (no money required), set a bond amount, or order you held. If you have an attorney present, they can argue for favorable bond conditions.'],
                ['Future dates are scheduled', 'Pretrial hearings and, if necessary, a trial date are set at or after arraignment.'],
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
            <h2 className="font-serif text-2xl text-[#0F172A] mb-3">When does arraignment happen?</h2>
            <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
            <p className="mb-4">
              If you were arrested and held in custody, arraignment typically occurs within a few
              business days. If you were released after arrest or received a summons, your arraignment
              date will be on the paperwork you received.
            </p>
            <p>
              In Medina County, arraignments for felony cases are held in the Medina County Court
              of Common Pleas. Misdemeanor arraignments are held in the applicable municipal court —
              Medina Municipal Court, Wadsworth Municipal Court, or Brunswick Municipal Court,
              depending on where the offense occurred.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-[#0F172A] mb-3">Should I have an attorney at arraignment?</h2>
            <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
            <p className="mb-4">
              Yes. Having an attorney at your arraignment means someone is present to argue for
              reasonable bond conditions, ensure your rights are protected from the start, and advise
              you on how to proceed. The early stages of a case set the tone for everything that follows.
            </p>
            <p>
              If you have been arrested or received a summons and have not yet spoken with an attorney,
              contact the office as soon as possible.
            </p>
          </div>

          <div className="bg-[#FAFAFA] border border-[#E5E7EB] rounded-[16px] p-6 flex flex-col sm:flex-row items-center justify-between gap-5">
            <div>
              <p className="font-serif text-[#0F172A] text-lg mb-1">Have an arraignment coming up?</p>
              <p className="text-sm text-[#6B7280]">Call now or request a consultation. Serving Medina County, Wayne County, and Northeast Ohio.</p>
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
