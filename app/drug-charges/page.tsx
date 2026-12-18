import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/siteConfig'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  alternates: { canonical: '/drug-charges/' },
  title: 'Drug Charges Defense Attorney Medina Ohio',
  description:
    'Facing drug possession, trafficking, or distribution charges in Medina or Wayne County Ohio? Understand your options. Call the Law Office of Yu Mi Kim-Reynolds for a confidential consultation.',
}

const drugCharges = [
  {
    charge: 'Drug Possession (felony of the 1st through 5th degree)',
    examples: 'Fentanyl, heroin, cocaine, methamphetamine',
    potential: 'Up to 11 years prison, substantial fines, license suspension',
    notes: 'Amount and schedule of drug determines felony degree',
  },
  {
    charge: 'Drug Possession (Misdemeanor)',
    examples: 'Marijuana (small amount), low-schedule drugs',
    potential: 'Up to 180 days jail, fines',
    notes: 'Ohio has modified marijuana laws; under 100g is minor misdemeanor (no jail)',
  },
  {
    charge: 'Drug Trafficking / Distribution',
    examples: 'Sale, offer to sell, or distribution of any controlled substance',
    potential: '1 year – 11 years prison depending on substance and amount',
    notes: 'Near school zones or involving minors: enhanced penalties',
  },
  {
    charge: 'Aggravated Possession / Trafficking',
    examples: 'Larger quantities of Schedule I or II drugs',
    potential: '2–11 years, mandatory prison in some cases',
    notes: 'Bulk amounts trigger mandatory minimum prison terms',
  },
  {
    charge: 'Permitting Drug Abuse',
    examples: 'Allowing drug use on property you own or control',
    potential: '2nd or 5th degree felony',
    notes: 'Often charged alongside other offenses',
  },
]

export default function DrugChargesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-cream py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-gold text-xs uppercase tracking-widest font-semibold mb-3">Practice Area</p>
          <h1 className="text-4xl md:text-5xl font-serif text-cream leading-tight mb-5">
            Drug Charge Defense in Northeast Ohio
          </h1>
          <p className="text-cream/80 text-lg max-w-2xl leading-relaxed mb-8">
            Drug charges in Ohio range from minor misdemeanors to serious felonies with mandatory
            prison terms. The type of substance, the amount, and the circumstances of the arrest
            all affect what you are facing. Understanding your options early makes a difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href={siteConfig.phoneHref} className="btn-call">Call {siteConfig.phone}</a>
            <Link href="/contact" className="btn-secondary">Request Consultation</Link>
          </div>
        </div>
      </section>

      {/* Charge types */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">Types of Drug Charges in Ohio</h2>
          <span className="divider-gold"></span>
          <div className="prose-legal space-y-4 mb-8">
            <p>
              Ohio drug laws are organized around the drug schedule (how dangerous the state considers
              the substance), the amount possessed or transferred, and the alleged conduct —
              possession, trafficking, or manufacturing.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-navy text-cream">
                  <th className="text-left px-4 py-3">Charge</th>
                  <th className="text-left px-4 py-3 hidden md:table-cell">Examples</th>
                  <th className="text-left px-4 py-3">Potential Penalty</th>
                </tr>
              </thead>
              <tbody>
                {drugCharges.map((row, i) => (
                  <tr key={row.charge} className={i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}>
                    <td className="px-4 py-3 font-medium text-navy align-top">{row.charge}</td>
                    <td className="px-4 py-3 text-slate align-top hidden md:table-cell">{row.examples}</td>
                    <td className="px-4 py-3 text-slate align-top">{row.potential}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate mt-3">
            Penalties shown are statutory maximums. Actual sentences depend on prior record, case facts, and many other factors.
          </p>
        </div>
      </section>

      {/* Search and seizure */}
      <section className="bg-cream py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">Fourth Amendment and Search Issues</h2>
          <span className="divider-gold"></span>
          <div className="prose-legal space-y-4">
            <p>
              Many drug cases turn on how the evidence was obtained. The Fourth Amendment prohibits
              unreasonable searches and seizures. If police searched your car, home, or person without
              a valid warrant or a recognized exception, the evidence obtained may be suppressible.
            </p>
            <p>
              Common search issues in drug cases include: traffic stops where the officer lacked
              reasonable suspicion, searches of cars without valid consent or probable cause,
              searches of homes without a warrant or valid exception, and informant-based warrants
              where the informant's reliability is questionable.
            </p>
            <p>
              A motion to suppress, if successful, can result in evidence being excluded from the
              case. Without that evidence, the prosecution may not be able to proceed. This is one
              of the most important tools in drug defense — and it depends entirely on the specific
              facts of how the stop and search were conducted.
            </p>
          </div>
        </div>
      </section>

      {/* Diversion programs */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">Diversion Programs and Treatment Options</h2>
          <span className="divider-gold"></span>
          <div className="prose-legal space-y-4">
            <p>
              For first-time or low-level drug offenders, Ohio courts and prosecutors sometimes offer
              diversion or intervention programs — typically drug treatment, education, and
              supervision — in exchange for reduced charges or dismissal after completion.
            </p>
            <p>
              <strong>Intervention in Lieu of Conviction (ILC)</strong> is an Ohio program that
              allows eligible defendants to complete treatment instead of facing conviction. If completed
              successfully, the case is dismissed and the arrest record may be sealed. Not everyone
              qualifies, and the decision depends on the charge, the drug, and your history.
            </p>
            <p>
              Drug court is another option in some counties. It involves structured supervision and
              treatment with the goal of avoiding incarceration for drug-related offenses.
            </p>
            <p>
              Whether any of these options are available in your case depends on the specific county,
              the charge, and your history. They are worth exploring early — these programs close
              as cases progress.
            </p>
          </div>
        </div>
      </section>

      {/* Marijuana note */}
      <section className="bg-cream py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-lg border border-gold/30 p-6">
            <h3 className="font-serif text-xl text-navy mb-3">Note on Marijuana in Ohio</h3>
            <p className="text-sm text-slate leading-relaxed mb-3">
              Ohio voters passed Issue 2 in November 2023, legalizing recreational marijuana for adults
              21 and over. Possession of under 2.5 ounces by adults is now legal. However,
              possession over legal limits, possession by minors, sale without a license, and
              driving under the influence of marijuana remain criminal offenses.
            </p>
            <p className="text-sm text-slate leading-relaxed">
              Federal law still classifies marijuana as a Schedule I controlled substance. Federal
              charges, federal employment, and certain licensing situations are not affected by
              Ohio's state law change.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-16 pb-24 md:pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-serif text-cream mb-4">
                Facing Drug Charges in Northeast Ohio?
              </h2>
              <p className="text-cream/70 leading-relaxed mb-6">
                Drug cases often have more options than people realize — but those options depend
                on acting early. Call or request a consultation to understand your situation.
              </p>
              <a href={siteConfig.phoneHref} className="btn-call">Call {siteConfig.phone}</a>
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
