import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/siteConfig'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  alternates: { canonical: '/theft-property-crimes/' },
  title: 'Theft & Property Crime Defense Medina Ohio',
  description:
    'Charged with theft, shoplifting, burglary, or a property crime in Medina or Wayne County Ohio? Understand the charges and your options. Call the Law Office of Yu Mi Kim-Reynolds.',
}

export default function TheftPage() {
  return (
    <>
      <section className="bg-navy text-cream py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-gold text-xs uppercase tracking-widest font-semibold mb-3">Practice Area</p>
          <h1 className="text-4xl md:text-5xl font-serif text-cream leading-tight mb-5">
            Theft & Property Crime Defense
          </h1>
          <p className="text-cream/80 text-lg max-w-2xl leading-relaxed mb-8">
            Theft charges in Ohio are classified by the value of the property involved. A small
            difference in that amount can mean the difference between a misdemeanor and a felony.
            Property crime charges also include burglary, breaking and entering, vandalism, and
            receiving stolen property — each with its own penalties and defenses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href={siteConfig.phoneHref} className="btn-call">Call {siteConfig.phone}</a>
            <Link href="/contact" className="btn-secondary">Request Consultation</Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">Ohio Theft Charge Levels</h2>
          <span className="divider-gold"></span>
          <div className="overflow-x-auto mt-6">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-navy text-cream">
                  <th className="text-left px-4 py-3">Value of Property</th>
                  <th className="text-left px-4 py-3">Charge Level</th>
                  <th className="text-left px-4 py-3">Potential Penalty</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Under $1,000', 'Misdemeanor 1', 'Up to 180 days jail, $1,000 fine'],
                  ['$1,000 – $7,499', 'Felony 5', '6–12 months prison'],
                  ['$7,500 – $149,999', 'Felony 4', '6–18 months prison'],
                  ['$150,000 – $749,999', 'Felony 3', '9 months – 5 years prison'],
                  ['$750,000 – $1,499,999', 'Felony 2', '2–8 years prison'],
                  ['$1,500,000 or more', 'Felony 1', '3–11 years prison'],
                ].map(([val, level, penalty], i) => (
                  <tr key={val} className={i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}>
                    <td className="px-4 py-3 font-medium text-navy">{val}</td>
                    <td className="px-4 py-3 text-slate">{level}</td>
                    <td className="px-4 py-3 text-slate">{penalty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate mt-3">
            Enhanced penalties apply for theft from elderly victims, theft during emergency conditions, and organized retail theft rings.
          </p>
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">Other Property Offenses</h2>
          <span className="divider-gold"></span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            {[
              ['Burglary', 'Entering a structure with intent to commit a crime. Charge level depends on whether anyone was present and whether the structure was occupied as a dwelling.'],
              ['Breaking and Entering', 'Entering without permission by force or deception. Different from burglary — typically a lower felony but still a serious charge.'],
              ['Receiving Stolen Property', 'Knowingly possessing property that was stolen. Does not require you to have committed the underlying theft — possession with knowledge is enough.'],
              ['Vandalism / Criminal Damaging', 'Damaging property without consent. Charge level depends on the cost of damage and who the property belongs to.'],
              ['Shoplifting (Petty Theft)', 'Taking merchandise from a retail establishment. Ohio allows civil recovery by retailers in addition to criminal charges.'],
              ['Identity Theft', 'Using another person\'s identifying information without consent. Can be charged as felony regardless of the monetary value involved.'],
            ].map(([title, desc]) => (
              <div key={title} className="bg-white rounded-lg border border-gray-200 p-5">
                <h4 className="font-semibold text-navy mb-2">{title}</h4>
                <p className="text-sm text-slate leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 pb-24 md:pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-serif text-cream mb-4">
                Charged With Theft or a Property Crime in Medina or Wayne County?
              </h2>
              <p className="text-cream/70 leading-relaxed mb-6">
                The value of the property, how it was obtained, and your prior record all affect
                what you are facing. Call or request a consultation to understand your specific situation.
              </p>
              <a href={siteConfig.phoneHref} className="btn-call">Call {siteConfig.phone}</a>
            </div>
            <div className="bg-white rounded-xl p-6">
              <ContactForm compact />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
