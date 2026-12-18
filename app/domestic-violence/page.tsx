import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/siteConfig'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  alternates: { canonical: '/domestic-violence/' },
  title: 'Domestic Violence Defense Attorney Medina Ohio',
  description:
    'Charged with domestic violence in Medina or Wayne County? Understand protection orders, the court process, and your rights. Call the Law Office of Yu Mi Kim-Reynolds for a confidential consultation.',
}

export default function DomesticViolencePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-cream py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-gold text-xs uppercase tracking-widest font-semibold mb-3">Practice Area</p>
          <h1 className="text-4xl md:text-5xl font-serif text-cream leading-tight mb-5">
            Domestic Violence Defense
          </h1>
          <p className="text-cream/80 text-lg max-w-2xl leading-relaxed mb-8">
            Domestic violence charges in Ohio carry serious consequences — criminal penalties,
            protection orders, and lasting effects on your family, housing, and employment.
            If you have been charged, understanding your situation and your options quickly matters.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href={siteConfig.phoneHref} className="btn-call">Call {siteConfig.phone}</a>
            <Link href="/contact" className="btn-secondary">Request Consultation</Link>
          </div>
        </div>
      </section>

      {/* Urgent */}
      <section className="bg-gold text-navy py-5">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-semibold text-sm text-center sm:text-left">
            Domestic violence charges move fast. A protection order can be issued the same day as arrest.
            The sooner you have counsel, the more options you have.
          </p>
          <a href={siteConfig.phoneHref} className="shrink-0 bg-navy text-gold font-bold px-5 py-2.5 rounded text-sm hover:bg-navy-dark transition-colors">
            Call Now
          </a>
        </div>
      </section>

      {/* What DV means */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">What a Domestic Violence Charge Means in Ohio</h2>
          <span className="divider-gold"></span>
          <div className="prose-legal space-y-4">
            <p>
              Under Ohio law, domestic violence covers physical harm, threats of physical harm, or
              causing fear of imminent harm to a family or household member. That includes spouses,
              former spouses, people who share a child, and people living together or who have
              previously lived together.
            </p>
            <p>
              A first-offense domestic violence charge is typically a <strong>first-degree misdemeanor</strong>,
              which carries up to 180 days in jail and a fine of up to $1,000. If the alleged victim
              was pregnant and the defendant knew it, or if there are prior convictions, the charge
              escalates to a felony.
            </p>
            <p>
              Importantly, Ohio domestic violence cases are prosecuted by the state — not just by the
              alleged victim. This means the victim cannot simply drop the charges. Once the police
              report is filed and the case moves to the prosecutor's office, the decision to proceed
              is the prosecutor's, not the alleged victim's. Many people are surprised by this.
            </p>
          </div>
        </div>
      </section>

      {/* Protection orders */}
      <section className="bg-cream py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">Protection Orders</h2>
          <span className="divider-gold"></span>
          <div className="prose-legal space-y-4">
            <p>
              A <strong>Temporary Protection Order (TPO)</strong> can be issued at or shortly after
              arrest, often before the first court appearance. It typically prohibits contact with
              the alleged victim and may require you to leave your shared home — even if you own or
              lease it.
            </p>
            <p>
              Violating a protection order is a separate criminal offense. Even if the alleged victim
              initiates contact, you can be charged for responding.
            </p>
            <p>
              A <strong>Civil Protection Order (CPO)</strong> is a longer-term order obtained through
              the civil court. It can last up to five years and can be renewed. It can also restrict
              your ability to see your children. These orders can follow you on background checks and
              affect employment.
            </p>
            <p>
              You have the right to contest a civil protection order at a hearing. That hearing is
              an important opportunity that should not be approached without legal counsel.
            </p>
          </div>
        </div>
      </section>

      {/* False accusations */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">False or Exaggerated Accusations</h2>
          <span className="divider-gold"></span>
          <div className="prose-legal space-y-4">
            <p>
              Domestic violence charges sometimes arise from contested separations, custody disputes,
              or situations where events were mischaracterized. The fact that police made an arrest
              does not establish guilt — it establishes that they had probable cause to make the arrest.
            </p>
            <p>
              If you believe the accusation is false or significantly exaggerated, the process involves
              gathering evidence — text messages, emails, call records, witness statements, medical
              records, and any documentation that contradicts the account. This takes time and
              deliberate work.
            </p>
            <p>
              Acting calmly and immediately — and not attempting to contact the alleged victim to
              work things out — is critical. Contact between you and the alleged victim, even if
              peaceful, can be used against you and may violate a protection order.
            </p>
          </div>
        </div>
      </section>

      {/* Consequences */}
      <section className="bg-cream py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">Consequences Beyond the Criminal Case</h2>
          <span className="divider-gold"></span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            {[
              ['Employment', 'Many employers conduct background checks. A domestic violence conviction can prevent hiring or result in termination, especially in fields with licensing requirements.'],
              ['Professional Licenses', 'Ohio professional licensing boards — nursing, teaching, social work, and others — may suspend or revoke licenses based on a domestic violence conviction.'],
              ['Firearms', 'Under federal law, a domestic violence conviction (even a misdemeanor) permanently prohibits firearm possession. This affects law enforcement, military, and many others.'],
              ['Child Custody', 'A domestic violence conviction or protection order is factored heavily in custody and visitation determinations in Ohio family court.'],
              ['Housing', 'Landlords run background checks. A conviction can disqualify you from rental housing and cause you to lose your current housing.'],
              ['Immigration', 'For non-citizens, a domestic violence conviction can have severe immigration consequences including deportation and inadmissibility.'],
            ].map(([title, desc]) => (
              <div key={title} className="bg-white rounded-lg border border-gray-200 p-5">
                <h4 className="font-semibold text-navy mb-2">{title}</h4>
                <p className="text-sm text-slate leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What to do immediately */}
      <section className="bg-navy text-cream py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-serif text-cream mb-6">What To Do Right Now</h2>
          <ol className="space-y-4">
            {[
              ['Do not contact the alleged victim', 'Even if you want to resolve things peacefully. Even if they contact you first. If there is a protection order in place, any contact — phone, text, through a friend — is a separate criminal offense.'],
              ['Do not speak to police without an attorney', 'You have the right to remain silent. Use it. Statements made to police are used in prosecution. Explain yourself to your attorney first.'],
              ['Document everything you can', 'Save text messages, emails, voicemails. Write down what happened while it is fresh. Note any witnesses.'],
              ['Contact an attorney immediately', 'The early stages of a domestic violence case — arraignment, protection order hearings, evidence gathering — set the tone for everything that follows.'],
            ].map(([title, desc], i) => (
              <li key={title} className="flex gap-4">
                <span className="shrink-0 w-7 h-7 rounded-full bg-gold text-navy font-bold text-sm flex items-center justify-center mt-0.5">{i + 1}</span>
                <div>
                  <h4 className="font-semibold text-cream mb-1">{title}</h4>
                  <p className="text-cream/70 text-sm leading-relaxed">{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-16 pb-24 md:pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-serif text-navy mb-4">
                Charged With Domestic Violence in Medina or Wayne County?
              </h2>
              <p className="text-slate leading-relaxed mb-6">
                These cases have tight timelines and serious long-term consequences.
                Call or submit a request for a confidential consultation today.
              </p>
              <a href={siteConfig.phoneHref} className="btn-primary">Call {siteConfig.phone}</a>
            </div>
            <div className="bg-cream rounded-xl p-6 border border-gray-200">
              <h3 className="font-serif text-lg text-navy mb-4">Request a Confidential Consultation</h3>
              <ContactForm compact />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
