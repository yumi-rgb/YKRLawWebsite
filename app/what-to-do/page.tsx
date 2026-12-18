import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/siteConfig'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  alternates: { canonical: '/what-to-do/' },
  title: 'Charged With a Crime in Ohio? What To Do | Kim-Reynolds Law',
  description:
    'Arrested or charged with a crime in Ohio? This guide explains what to do first, what arraignment means, and why getting a lawyer early matters. Serving Medina and Wayne County.',
}

export default function WhatToDoPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-cream py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-gold text-xs uppercase tracking-widest font-semibold mb-3">Start Here</p>
          <h1 className="text-4xl md:text-5xl font-serif text-cream leading-tight mb-5">
            Charged With a Crime?<br />Here's What To Do.
          </h1>
          <p className="text-cream/80 text-lg max-w-2xl leading-relaxed mb-8">
            Being arrested or charged with a crime is disorienting. Most people have no experience
            with the criminal justice system and do not know what to expect. This page explains
            what happens, what you should do, and what mistakes to avoid.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href={siteConfig.phoneHref} className="btn-call">Call {siteConfig.phone}</a>
            <Link href="/contact" className="btn-secondary">Request Consultation</Link>
          </div>
        </div>
      </section>

      {/* Step 1 */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">Step 1: Exercise Your Right to Remain Silent</h2>
          <span className="divider-gold"></span>
          <div className="prose-legal space-y-4">
            <p>
              When police question you, you do not have to answer. You have a constitutional right —
              under the Fifth Amendment — to remain silent. This is not a technicality. It is one
              of the most important protections you have.
            </p>
            <p>
              What people often do not understand is that <strong>anything you say can be used
              against you</strong> — not just confessions. Partial explanations, inconsistencies
              in your account, or innocent-sounding statements can all be used by prosecutors to
              build a case. Experienced investigators know how to use informal conversation against
              you.
            </p>
            <p>
              The right thing to say to police is: <em>"I am invoking my right to remain silent
              and I would like to speak with an attorney."</em> Then stop talking.
            </p>
            <p>
              You can be polite. You do not need to be hostile. But you should not explain,
              justify, or minimize what happened until you have spoken with a lawyer.
            </p>
          </div>
        </div>
      </section>

      {/* Step 2 */}
      <section className="bg-cream py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">Step 2: Understand What You're Facing</h2>
          <span className="divider-gold"></span>
          <div className="prose-legal space-y-4">
            <p>
              Criminal charges in Ohio are classified as felonies or misdemeanors.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-4">
              <div className="bg-white rounded-lg border border-gray-200 p-5">
                <h4 className="font-semibold text-navy mb-3">Misdemeanors</h4>
                <ul className="space-y-2 text-sm text-slate">
                  <li>• 1st Degree: Up to 180 days jail, $1,000 fine</li>
                  <li>• 2nd Degree: Up to 90 days jail, $750 fine</li>
                  <li>• 3rd Degree: Up to 60 days jail, $500 fine</li>
                  <li>• 4th Degree: Up to 30 days jail, $250 fine</li>
                  <li>• Minor Misdemeanor: No jail, up to $150 fine</li>
                </ul>
                <p className="text-xs text-slate mt-3">
                  Examples: first-offense OVI, simple assault, petty theft, domestic violence (first offense).
                </p>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-5">
                <h4 className="font-semibold text-navy mb-3">Felonies</h4>
                <ul className="space-y-2 text-sm text-slate">
                  <li>• 5th Degree: 6–12 months prison</li>
                  <li>• 4th Degree: 6–18 months prison</li>
                  <li>• 3rd Degree: 9 months – 5 years prison</li>
                  <li>• 2nd Degree: 2–8 years prison</li>
                  <li>• 1st Degree: 3–11 years prison</li>
                  <li>• Unclassified: Murder, rape (special ranges)</li>
                </ul>
                <p className="text-xs text-slate mt-3">
                  Examples: drug trafficking, felony assault, burglary, identity theft.
                </p>
              </div>
            </div>
            <p className="mt-4">
              Even misdemeanor convictions matter. A conviction can appear on background checks
              indefinitely, affect professional licensing, affect immigration status, and impact
              housing and employment. <em>Do not treat a misdemeanor as trivial.</em>
            </p>
          </div>
        </div>
      </section>

      {/* Step 3 — Arraignment */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">Step 3: Your First Court Appearance (Arraignment)</h2>
          <span className="divider-gold"></span>
          <div className="prose-legal space-y-4">
            <p>
              The arraignment is your first formal appearance in court. Here is what happens:
            </p>
            <ol className="space-y-4 list-none mt-4">
              {[
                ['Charges are read aloud', 'The judge will state the charges against you formally. This is when you find out exactly what you are charged with.'],
                ['You enter a plea', 'You will be asked to plead guilty, not guilty, or no contest. In most cases, the right initial plea is not guilty — this preserves your options. Pleading guilty at arraignment before you have reviewed the evidence is almost never the right move.'],
                ['Bond is set or continued', 'The judge decides whether to release you on personal recognizance (no payment required), set a bond amount, or hold you. Your attorney can argue for reasonable bond conditions.'],
                ['Dates are scheduled', 'Pretrial hearings and, if necessary, trial dates are set.'],
              ].map(([title, desc]) => (
                <li key={title} className="flex gap-4">
                  <span className="text-gold mt-1 shrink-0">→</span>
                  <div>
                    <strong className="text-navy">{title}:</strong>{' '}
                    <span className="text-slate">{desc}</span>
                  </div>
                </li>
              ))}
            </ol>
            <p>
              If you were arrested and held, arraignment typically happens within a few business days.
              If you received a summons, your arraignment date should be on the paperwork.
            </p>
          </div>
        </div>
      </section>

      {/* Step 4 — Hire */}
      <section className="bg-cream py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">Step 4: Get an Attorney Before Your First Court Date</h2>
          <span className="divider-gold"></span>
          <div className="prose-legal space-y-4">
            <p>
              The early stages of a criminal case set the tone for everything that follows. Evidence
              is gathered, statements are made, and initial impressions are formed. Having an attorney
              from the start means someone is looking out for your rights at every step — not just
              at trial.
            </p>
            <p>
              A public defender is available if you cannot afford private counsel. However, public
              defenders carry very high caseloads and are often not available until the arraignment
              date. A private attorney who is engaged early can review police reports before court,
              investigate the facts, and come to arraignment prepared.
            </p>
            <p>
              If you have been charged and have not yet spoken with an attorney, call now.
              There is no commitment required to have an initial conversation.
            </p>
          </div>
        </div>
      </section>

      {/* What prosecutors do */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">What Prosecutors Are Doing While You Wait</h2>
          <span className="divider-gold"></span>
          <div className="prose-legal space-y-4">
            <p>
              The prosecution begins building its case from the moment of arrest. Officers write
              reports, evidence is collected and logged, witnesses are contacted, and the prosecutor
              reviews everything to decide what charges to file and whether to offer any plea deal.
            </p>
            <p>
              The prosecution's job is to convict. They are professionals who do this every day.
              Your attorney's job is to review everything they have, identify weaknesses in their
              case, and build the strongest possible defense on your behalf.
            </p>
            <p>
              Many cases are resolved without trial — through negotiated pleas, dismissals, or
              diversion programs. But how well your attorney understands the case and the prosecution's
              evidence directly affects the quality of any outcome.
            </p>
          </div>
        </div>
      </section>

      {/* Quick reference */}
      <section className="bg-navy py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-serif text-cream mb-8">Quick Reference: What To Do and What Not To Do</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-navy-light rounded-lg border border-green-500/30 p-5">
              <h4 className="text-green-400 font-semibold mb-4 flex items-center gap-2">
                <span>✓</span> Do This
              </h4>
              <ul className="space-y-3 text-sm text-cream/80">
                <li>→ Remain silent when questioned by police</li>
                <li>→ Ask for an attorney immediately</li>
                <li>→ Show up to all court dates</li>
                <li>→ Gather and preserve any documentation</li>
                <li>→ Write down what happened while it's fresh</li>
                <li>→ Follow all court and bond conditions</li>
                <li>→ Contact an attorney as soon as possible</li>
              </ul>
            </div>
            <div className="bg-navy-light rounded-lg border border-red-500/30 p-5">
              <h4 className="text-red-400 font-semibold mb-4 flex items-center gap-2">
                <span>✗</span> Do Not Do This
              </h4>
              <ul className="space-y-3 text-sm text-cream/80">
                <li>→ Talk to police without an attorney present</li>
                <li>→ Miss any court date or probation meeting</li>
                <li>→ Discuss your case on social media</li>
                <li>→ Contact alleged victims or witnesses</li>
                <li>→ Plead guilty before reviewing the evidence</li>
                <li>→ Assume the charge is minor and doesn't matter</li>
                <li>→ Wait to get legal advice</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-16 pb-24 md:pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-serif text-navy mb-4">Ready to Talk to an Attorney?</h2>
              <p className="text-slate leading-relaxed mb-6">
                If you have been charged with a crime in Medina County, Wayne County, Summit County,
                or surrounding Northeast Ohio courts, call now or request a consultation.
                The conversation is confidential.
              </p>
              <a href={siteConfig.phoneHref} className="btn-primary">Call {siteConfig.phone}</a>
            </div>
            <div className="bg-cream rounded-xl p-6 border border-gray-200">
              <h3 className="font-serif text-lg text-navy mb-4">Request a Consultation</h3>
              <ContactForm compact />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
