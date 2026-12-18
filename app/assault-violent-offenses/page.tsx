import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/siteConfig'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  alternates: { canonical: '/assault-violent-offenses/' },
  title: 'Assault & Violent Offense Defense Medina Ohio',
  description:
    'Charged with assault or a violent offense in Medina or Wayne County Ohio? Understand the charges, the process, and your options. Call the Law Office of Yu Mi Kim-Reynolds.',
}

export default function AssaultPage() {
  return (
    <>
      <section className="bg-navy text-cream py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-gold text-xs uppercase tracking-widest font-semibold mb-3">Practice Area</p>
          <h1 className="text-4xl md:text-5xl font-serif text-cream leading-tight mb-5">
            Assault & Violent Offense Defense
          </h1>
          <p className="text-cream/80 text-lg max-w-2xl leading-relaxed mb-8">
            Assault charges in Ohio range from a first-degree misdemeanor to a first-degree felony.
            The distinction matters enormously. Context, the relationship between parties,
            any weapons involved, and the extent of alleged injury all affect the charge level —
            and all of them can be examined and challenged.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href={siteConfig.phoneHref} className="btn-call">Call {siteConfig.phone}</a>
            <Link href="/contact" className="btn-secondary">Request Consultation</Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">Ohio Assault Charges Explained</h2>
          <span className="divider-gold"></span>
          <div className="space-y-5 mt-6">
            {[
              {
                title: 'Simple Assault (Misdemeanor 1)',
                desc: 'Knowingly causing or attempting to cause physical harm to another person. Up to 180 days in jail and a $1,000 fine. This is a first-degree misdemeanor in most circumstances.',
              },
              {
                title: 'Aggravated Assault (Felony 4)',
                desc: 'Knowingly causing serious physical harm, or causing physical harm with a deadly weapon, under provocation. 6–18 months in prison. Distinguishable from felonious assault by the element of serious provocation.',
              },
              {
                title: 'Felonious Assault (Felony 2)',
                desc: 'Knowingly causing serious physical harm, or causing harm with a deadly weapon or dangerous ordnance — without a provocation mitigator. 2–8 years in prison. This is one of the most serious assault charges.',
              },
              {
                title: 'Assault on a Peace Officer (Felony 4)',
                desc: 'Assault on a law enforcement officer, firefighter, or other protected class of worker is charged as a fourth-degree felony regardless of injury level. Penalties are significantly elevated from standard assault.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-cream rounded-lg border border-gray-200 p-5">
                <h4 className="font-semibold text-navy mb-2">{item.title}</h4>
                <p className="text-sm text-slate leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">Defense Approaches</h2>
          <span className="divider-gold"></span>
          <div className="prose-legal space-y-4 mt-4">
            <p>
              Assault cases often turn on disputed facts — what happened, who initiated contact,
              what the level of injury actually was, and whether the defendant acted in self-defense
              or defense of another.
            </p>
            <p>
              Ohio law recognizes self-defense as an affirmative defense to assault and other violent
              offenses. Under Ohio's self-defense law, if a person reasonably believes that force was
              necessary to protect themselves or another person from imminent harm, that use of force
              may be justified. The prosecution bears the burden of disproving self-defense beyond
              a reasonable doubt once the defense is raised.
            </p>
            <p>
              Other relevant issues include: witness credibility, inconsistencies in the
              complainant's account, medical record review, surveillance or body camera footage,
              prior history between parties, and whether the charge level accurately reflects the
              actual conduct.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 pb-24 md:pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-serif text-cream mb-4">Charged With Assault in Medina or Wayne County?</h2>
              <p className="text-cream/70 leading-relaxed mb-6">
                The specific charge level and the facts of your case both matter greatly.
                Call for a confidential consultation to understand your situation and your options.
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
