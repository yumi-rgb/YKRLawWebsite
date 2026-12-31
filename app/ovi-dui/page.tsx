import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/siteConfig'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  alternates: { canonical: '/ovi-dui/' },
  title: 'OVI / DUI Defense Attorney Medina Ohio',
  description:
    'Charged with OVI or DUI in Medina County or Wayne County? Understand Ohio OVI penalties, license suspension, and your options. Call the Law Office of Yu Mi Kim-Reynolds.',
}

const penalties = [
  {
    label: 'First OVI (Low Test)',
    jail: '3 days – 6 months',
    fine: '$565 – $1,075',
    license: '1–3 year suspension',
    notes: 'A 3-day driver intervention program may replace the 3 days in jail',
  },
  {
    label: 'First OVI (High Test)',
    jail: '6 days – 6 months',
    fine: '$565 – $1,075',
    license: '1–3 year suspension',
    notes: 'High test = .17 BAC or higher; 3 days jail + 3-day driver intervention program, or 6 days jail',
  },
  {
    label: 'Second OVI (within 10 years)',
    jail: '10 days – 6 months (20 days if high test)',
    fine: '$715 – $1,625',
    license: '1–7 year suspension',
    notes: '90-day vehicle immobilization and plate impoundment if the vehicle is registered to you',
  },
  {
    label: 'Third OVI (within 10 years)',
    jail: '30 days – 1 year (60 days if high test)',
    fine: '$1,040 – $2,750',
    license: '2–12 year suspension',
    notes: 'Misdemeanor; vehicle forfeiture if registered to you',
  },
]

export default function OviPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-cream py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-gold text-xs uppercase tracking-widest font-semibold mb-3">Practice Area</p>
          <h1 className="text-4xl md:text-5xl font-serif text-cream leading-tight mb-5">
            OVI / DUI Defense in Northeast Ohio
          </h1>
          <p className="text-cream/80 text-lg max-w-2xl leading-relaxed mb-8">
            An OVI arrest in Ohio moves quickly. License suspension can begin within days.
            Criminal court proceeds on its own timeline. Understanding what you are facing —
            and what your options are — matters right now.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href={siteConfig.phoneHref} className="btn-call">
              Call {siteConfig.phone}
            </a>
            <Link href="/contact" className="btn-secondary">
              Request Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Urgent callout */}
      <section className="bg-gold text-navy py-6">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-semibold text-center sm:text-left">
            Arrested for OVI in Medina or Wayne County? Call immediately.
            License suspension hearings have short deadlines.
          </p>
          <a href={siteConfig.phoneHref} className="shrink-0 bg-navy text-gold font-bold px-5 py-2.5 rounded hover:bg-navy-dark transition-colors text-sm">
            Call Now
          </a>
        </div>
      </section>

      {/* What is OVI */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">What Is an OVI Charge?</h2>
          <span className="divider-gold"></span>
          <div className="prose-legal space-y-4">
            <p>
              In Ohio, OVI stands for Operating a Vehicle Under the Influence. It is what most states
              call a DUI. You can be charged with OVI if a law enforcement officer believes you were
              operating a vehicle while impaired by alcohol, drugs, or a combination of both.
            </p>
            <p>
              The two most common bases for an OVI charge are a breath or blood test result at or
              above .08% BAC, or observed impairment if an officer concludes you were driving while
              impaired regardless of test results. You can also be charged for refusal to take a test —
              and refusal carries its own automatic license suspension under Ohio law.
            </p>
            <p>
              OVI is taken seriously by Ohio courts. Even a first offense carries mandatory minimum
              jail time, substantial fines, a license suspension, and a permanent mark on your criminal
              record. A second or third offense escalates quickly into territory with much more serious
              consequences.
            </p>
          </div>
        </div>
      </section>

      {/* ALS Suspension */}
      <section className="bg-cream py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">Administrative License Suspension (ALS)</h2>
          <span className="divider-gold"></span>
          <div className="prose-legal space-y-4">
            <p>
              If you tested at or above the legal limit or refused a breath/blood test, Ohio law
              triggers an <strong>Administrative License Suspension</strong> — separate from any
              criminal penalty. This suspension takes effect immediately when the officer serves the notice, not at
              conviction.
            </p>
            <p>
              You can appeal the ALS at your initial appearance in court or within 30 days after it.
              The initial appearance must be held within five days of the arrest. Missing that deadline generally waives your right to contest it. This is one reason
              it is important to contact an attorney quickly after an OVI arrest, not after your first
              court date.
            </p>
            <div className="bg-white rounded-lg border border-gray-200 p-5 mt-4">
              <h4 className="font-semibold text-navy mb-3">ALS Suspension Periods</h4>
              <ul className="text-sm text-slate space-y-2">
                <li className="flex gap-3"><span className="text-gold">→</span> Failed test, no prior OVI in 10 years: <strong>90 days</strong></li>
                <li className="flex gap-3"><span className="text-gold">→</span> Refusal, no prior in 10 years: <strong>1 year</strong></li>
                <li className="flex gap-3"><span className="text-gold">→</span> Failed test, 1 prior in 10 years: <strong>1 year</strong> (2 priors: 2 years; 3 or more: 3 years)</li>
                <li className="flex gap-3"><span className="text-gold">→</span> Refusal, 1 prior in 10 years: <strong>2 years</strong> (2 priors: 3 years; 3 or more: 5 years)</li>
              </ul>
              <p className="text-xs text-slate mt-3">
                A limited driving privileges order may be available in some cases. This allows driving for
                work, school, or medical appointments subject to court conditions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Should I refuse? */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">Should I Refuse a Breath or Blood Test?</h2>
          <span className="divider-gold"></span>
          <div className="prose-legal space-y-4">
            <p>
              This is one of the most common questions people ask after an OVI stop. The honest answer is
              that there is no single right answer — it depends on your situation.
            </p>
            <p>
              Refusing a test avoids giving police a recorded BAC number, but it does not prevent arrest.
              Ohio has implied consent laws, which means by driving on Ohio roads you have already
              consented to testing. Refusal triggers an automatic longer license suspension and can be
              used against you in court.
            </p>
            <p>
              If you have already refused, that decision is made. Focus now on what comes next. If you
              tested above the limit, the recorded BAC can be challenged through the accuracy of the
              testing device, the manner of the stop, how the test was administered, and other factors.
            </p>
          </div>
        </div>
      </section>

      {/* Penalty chart */}
      <section className="bg-cream py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">Ohio OVI Penalties at a Glance</h2>
          <span className="divider-gold"></span>
          <p className="prose-legal mb-6">
            These are statutory ranges. Actual sentences depend on the court, the facts, and many
            other factors. This is not legal advice — it is a general reference.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[580px] text-sm border-collapse [&_td]:align-top">
              <thead>
                <tr className="bg-navy text-cream">
                  <th className="text-left px-4 py-3 font-semibold w-[34%] md:w-[42%]">Charge</th>
                  <th className="text-left px-4 py-3 font-semibold">Jail</th>
                  <th className="text-left px-4 py-3 font-semibold">Fine</th>
                  <th className="text-left px-4 py-3 font-semibold">License</th>
                </tr>
              </thead>
              <tbody>
                {penalties.map((row, i) => (
                  <tr key={row.label} className={i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}>
                    <td className="px-4 py-3 font-medium text-navy">
                      {row.label}
                      <span className="block mt-1 text-xs font-normal text-slate">{row.notes}</span>
                    </td>
                    <td className="px-4 py-3 text-slate">{row.jail}</td>
                    <td className="px-4 py-3 text-slate">{row.fine}</td>
                    <td className="px-4 py-3 text-slate">{row.license}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate mt-3">
            Felony OVI (4th offense within 10 years, 6th within 20 years, or any OVI after a prior felony
            OVI) carries a fine of $1,540 to $10,500, a 3-year-to-life license suspension, and possible
            state prison. Vehicle forfeiture may also apply.
          </p>
        </div>
      </section>

      {/* What happens next */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">What Happens After an OVI Arrest</h2>
          <span className="divider-gold"></span>
          <ol className="space-y-5 mt-6">
            {[
              ['Arrest and booking', 'You are taken into custody, your driver\'s license is taken and the suspension notice is served if you failed or refused a test.'],
              ['ALS begins', 'The administrative license suspension starts right away. You can appeal it at your initial appearance or within 30 days after.'],
              ['Arraignment', 'Your first court appearance, where charges are read and you enter an initial plea. Bond may be addressed.'],
              ['Pre-trial hearings', 'Defense and prosecution exchange evidence. Motions to suppress — challenging the stop, the test, or the procedure — are filed here if applicable.'],
              ['Negotiation or trial', 'Many OVI cases resolve through a plea agreement. Some cases go to trial. The path depends on the facts of the specific case.'],
              ['Sentencing', 'If convicted or if you plead guilty, sentencing includes the mandatory minimums and whatever the court orders within statutory ranges.'],
            ].map(([title, desc], i) => (
              <li key={title} className="flex gap-5">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-navy text-gold font-bold text-sm flex items-center justify-center">{i + 1}</span>
                <div>
                  <h4 className="font-semibold text-navy mb-1">{title}</h4>
                  <p className="text-sm text-slate leading-relaxed">{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-16 pb-24 md:pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-serif text-cream mb-4">
                Facing an OVI Charge in Medina or Wayne County?
              </h2>
              <p className="text-cream/70 leading-relaxed mb-6">
                The time to act is now — not after your first court date. ALS appeal deadlines
                and the initial framing of your case both happen early. Call or request a consultation.
              </p>
              <a href={siteConfig.phoneHref} className="btn-call">
                Call {siteConfig.phone}
              </a>
            </div>
            <div className="bg-white rounded-xl p-6">
              <h3 className="font-serif text-lg text-navy mb-4">Request a Consultation</h3>
              <ContactForm compact />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
