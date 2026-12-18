import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/siteConfig'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  alternates: { canonical: '/criminal-defense/' },
  title: 'Criminal Defense Attorney Medina Ohio',
  description:
    'Facing a criminal charge in Medina County or Wayne County Ohio? Understand the process, your rights, and your options. The Law Office of Yu Mi Kim-Reynolds handles criminal defense throughout Northeast Ohio.',
}

const practiceAreas = [
  { title: 'OVI / DUI', href: '/ovi-dui', desc: 'License suspension, criminal penalties, and court appearances. Time-sensitive from day one.' },
  { title: 'Domestic Violence', href: '/domestic-violence', desc: 'Protection orders, criminal charges, family consequences. Requires immediate, careful attention.' },
  { title: 'Drug Charges', href: '/drug-charges', desc: 'Possession to trafficking. Felony to misdemeanor. Search issues often matter here.' },
  { title: 'Assault & Violent Offenses', href: '/assault-violent-offenses', desc: 'Simple assault to felonious assault. Context and evidence are everything.' },
  { title: 'Theft & Property Crimes', href: '/theft-property-crimes', desc: 'Shoplifting, burglary, receiving stolen property. The value of the item determines the charge level.' },
  { title: 'Probation & Warrants', href: '/probation-violations-warrants', desc: 'An active warrant or probation violation can mean immediate arrest. Act now.' },
  { title: 'Appeals', href: '/appeals', desc: 'If something went wrong at trial or sentencing, post-conviction options may be available.' },
]

export default function CriminalDefensePage() {
  return (
    <>
      <section className="bg-navy text-cream py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-gold text-xs uppercase tracking-widest font-semibold mb-3">Practice Overview</p>
          <h1 className="text-4xl md:text-5xl font-serif text-cream leading-tight mb-5">
            Criminal Defense in Northeast Ohio
          </h1>
          <p className="text-cream/80 text-lg max-w-2xl leading-relaxed mb-8">
            Criminal charges — whether a misdemeanor or a serious felony — have real consequences
            that extend beyond the courtroom. Employment, housing, licensing, family, and
            immigration status are all potentially affected. Understanding what you are facing,
            and getting qualified legal guidance early, matters.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href={siteConfig.phoneHref} className="btn-call">Call {siteConfig.phone}</a>
            <Link href="/contact" className="btn-secondary">Request Consultation</Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">What We Handle</h2>
          <span className="divider-gold"></span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            {practiceAreas.map((area) => (
              <Link key={area.href} href={area.href} className="card group hover:border-gold/40">
                <h3 className="font-serif text-lg text-navy group-hover:text-gold transition-colors mb-2">{area.title}</h3>
                <p className="text-sm text-slate leading-relaxed mb-3">{area.desc}</p>
                <span className="text-gold text-sm font-medium group-hover:underline">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">How Criminal Cases Work in Ohio</h2>
          <span className="divider-gold"></span>
          <div className="prose-legal space-y-4 mt-4">
            <p>
              Ohio criminal cases follow a defined procedural path. Understanding that path helps
              you make better decisions at each stage.
            </p>
            <p>
              Most cases start with an arrest or a summons. After arrest, you will have an
              arraignment — your first court appearance — where charges are read, you enter a plea,
              and bond is addressed. Pretrial hearings follow, where evidence is exchanged and
              motions are filed. Many cases are resolved through negotiation. Some go to trial.
            </p>
            <p>
              At every stage, having an attorney who has reviewed the evidence and understands the
              specific court and prosecution makes a difference. Early involvement — before arraignment,
              before statements are made — typically gives the defense the most to work with.
            </p>
            <div className="bg-white rounded-lg border border-gray-200 p-5 mt-4">
              <p className="font-semibold text-navy mb-2">Not sure where your charge fits?</p>
              <p className="text-sm text-slate mb-3">
                If you received a summons or were arrested but are not sure what category your
                charge falls under, call or submit a request. We can review the paperwork and
                explain what you are actually facing.
              </p>
              <a href={siteConfig.phoneHref} className="text-gold font-semibold text-sm hover:underline">
                Call {siteConfig.phone} →
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 pb-24 md:pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-serif text-cream mb-4">Charged With a Crime?</h2>
              <p className="text-cream/70 leading-relaxed mb-6">
                Call or submit a request. We represent clients in Medina County, Wayne County,
                Summit County, and surrounding Northeast Ohio courts.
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
