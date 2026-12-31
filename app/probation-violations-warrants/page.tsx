import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/siteConfig'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  alternates: { canonical: '/probation-violations-warrants/' },
  title: 'Probation Violations & Warrants Attorney Medina Ohio',
  description:
    'Probation violation or active warrant in Medina or Wayne County Ohio? These require immediate action. Call the Law Office of Yu Mi Kim-Reynolds now before the situation gets worse.',
}

export default function ProbationWarrantsPage() {
  return (
    <>
      {/* Hero — high urgency */}
      <section className="bg-navy text-cream py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-gold text-xs uppercase tracking-widest font-semibold mb-3">Practice Area</p>
          <h1 className="text-4xl md:text-5xl font-serif text-cream leading-tight mb-5">
            Probation Violations & Warrants
          </h1>
          <p className="text-cream/80 text-lg max-w-2xl leading-relaxed mb-8">
            An active warrant or probation violation puts you at risk of arrest at any time — during
            a traffic stop, at your job, at home. These situations do not resolve on their own.
            Acting now, before law enforcement acts first, gives you significantly more control
            over the outcome.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href={siteConfig.phoneHref} className="btn-call">Call Now — {siteConfig.phone}</a>
            <Link href="/contact" className="btn-secondary">Request Consultation</Link>
          </div>
        </div>
      </section>

      {/* Urgent banner */}
      <section className="bg-red-700 text-white py-5">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-semibold text-sm text-center sm:text-left">
            If you have an active warrant, you can be arrested at any time. Call immediately.
          </p>
          <a href={siteConfig.phoneHref} className="shrink-0 bg-white text-red-700 font-bold px-5 py-2.5 rounded text-sm hover:bg-red-50 transition-colors">
            Call Now
          </a>
        </div>
      </section>

      {/* Warrants section */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">Bench Warrants and Failure to Appear</h2>
          <span className="divider-gold"></span>
          <div className="prose-legal space-y-4">
            <p>
              A <strong>bench warrant</strong> is issued by a judge when someone fails to appear
              for a required court date. It authorizes law enforcement to arrest you wherever you
              are found. Unlike an arrest warrant, a bench warrant does not require police to
              actively search for you — but it means any encounter with law enforcement (a traffic
              stop, a neighbor's call, a workplace check) can result in immediate arrest and jail.
            </p>
            <p>
              Many people have warrants they do not know about — from old tickets, missed court
              dates years ago, or cases they thought were resolved. A warrant check can be done
              through the court system or through an attorney.
            </p>
            <div className="bg-cream rounded-lg border border-gray-200 p-5 mt-4">
              <h4 className="font-semibold text-navy mb-3">Common Questions About Warrants</h4>
              <div className="space-y-4">
                {[
                  ['Will police come to my house for a bench warrant?', 'Not always immediately — but they can. Law enforcement often becomes aware of warrants during routine stops. If you have an active warrant, you are at risk any time you encounter police.'],
                  ['Can I just show up to court to clear the warrant?', 'You can, but showing up without an attorney to a warrant recall can result in immediate detention and potentially unfavorable bond conditions. Having counsel present makes a significant difference.'],
                  ['What if I missed a court date by accident?', 'Courts see many failure-to-appear situations. An attorney can often contact the court, get the warrant recalled, and arrange a new court date with substantially better outcomes than appearing unrepresented.'],
                  ['What if the warrant is from another county?', 'Warrants from other Ohio counties or other states are still active and can be executed in Medina or Wayne County. We can help you understand the scope of the warrant and how to address it.'],
                ].map(([q, a]) => (
                  <div key={q}>
                    <p className="font-semibold text-navy text-sm mb-1">{q}</p>
                    <p className="text-sm text-slate leading-relaxed">{a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Probation violations */}
      <section className="bg-cream py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">Probation Violations</h2>
          <span className="divider-gold"></span>
          <div className="prose-legal space-y-4">
            <p>
              Probation is a court-supervised alternative to incarceration. When you violate a
              condition of probation — even a technical violation — the court can revoke probation
              and impose the original suspended sentence. That can mean significant jail or prison
              time.
            </p>
            <h3 className="text-xl font-serif text-navy mt-6 mb-3">Common Probation Violations</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                'Failing a drug or alcohol test',
                'Missing a scheduled meeting with your probation officer',
                'Failure to report a new arrest',
                'Failure to pay fines, court costs, or restitution',
                'Traveling outside permitted area without approval',
                'Failure to complete required programs or community service',
                'Committing a new criminal offense',
                'Possession of weapons when prohibited by probation terms',
              ].map((v) => (
                <div key={v} className="flex items-start gap-2 text-sm text-slate">
                  <span className="text-gold mt-1 shrink-0">→</span> {v}
                </div>
              ))}
            </div>
          </div>

          <div className="prose-legal space-y-4 mt-8">
            <h3 className="text-xl font-serif text-navy mb-3">What Happens at a Probation Violation Hearing</h3>
            <p>
              A probation violation is heard by the judge who handled the original case, not a jury.
              The standard of proof is lower than a criminal trial — the judge only needs to find
              that a violation occurred by a <em>preponderance of the evidence</em> (more likely
              than not), not beyond a reasonable doubt.
            </p>
            <p>
              This means probation violations can result in incarceration even when the underlying
              conduct would not have resulted in a separate criminal conviction. Having counsel at
              the violation hearing to present your situation and advocate for a modified probation
              rather than revocation is important.
            </p>
            <p>
              Possible outcomes at a violation hearing include: warning and continuation of probation,
              modification of probation conditions, extension of the probation period, and
              revocation with imposition of the original suspended sentence.
            </p>
          </div>
        </div>
      </section>

      {/* Probation tips */}
      <section id="probation-tips" className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">How to Stay on Track on Probation</h2>
          <span className="divider-gold"></span>
          <p className="text-slate leading-relaxed mb-8">
            Most probation problems start small: a missed appointment, a lost form, a payment that
            slipped. These habits help you avoid them.
          </p>
          <ol className="space-y-5">
            {[
              ["Know your conditions.", "Read every page before you sign, and ask about anything you do not understand. Keep a copy where you can find it."],
              ["Show up, and be early.", "Put every appointment, test, class, and court date on your phone. If an emergency comes up, call before the appointment, not after."],
              ["Keep proof of everything.", "Save receipts, class certificates, community service hours, pay stubs, and test results. Write down the date and time of each call to your probation officer."],
              ["Ask before you travel, move, or change jobs.", "Your conditions may require permission or notice first. Get the answer in writing if you can."],
              ["Do not ignore money you owe.", "If you cannot pay, keep going to your appointments and gather proof of your income and bills. Talk to your lawyer early about asking the court for more time."],
              ["Legal does not always mean allowed.", "Alcohol, marijuana, and some hemp or CBD products may break your conditions or cause a failed test, even when they are legal for other adults. Tell the person testing you about your prescriptions, and bring proof."],
              ["Report all contact with law enforcement.", "If your conditions say to report any contact with law enforcement, that means all contact, not just an arrest or a ticket. It counts even if you were only a witness or the victim. Check your conditions for how soon you must report it, and keep proof that you did."],
              ["Call a lawyer before you explain a possible violation.", "Be polite and truthful, and never lie to your probation officer. But what you say can be used against you at a violation hearing. If you missed something, failed a test, or were arrested or charged, call a lawyer right away. Do not wait: your conditions may give you a short deadline to report it."],
              ["Never skip court.", "Missing a hearing can lead to a warrant, even if the original problem was small."],
            ].map(([title, desc], i) => (
              <li key={title} className="flex gap-4">
                <span className="shrink-0 w-7 h-7 rounded-full bg-gold text-navy font-bold text-sm flex items-center justify-center mt-0.5">{i + 1}</span>
                <div>
                  <h3 className="font-semibold text-navy mb-1">{title}</h3>
                  <p className="text-slate text-sm leading-relaxed">{desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="text-slate text-sm leading-relaxed mt-8">
            Every case is different. This is general information, not legal advice. Follow your own
            court order and conditions, and ask a lawyer about your situation.
          </p>
          <p className="font-semibold text-navy mt-4">
            Worried about a possible violation? Call{' '}
            <a href={siteConfig.phoneHref} className="underline">{siteConfig.phone}</a> before your next appointment.
          </p>
        </div>
      </section>

      {/* What to do */}
      <section className="bg-navy text-cream py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-serif text-cream mb-6">What To Do Right Now</h2>
          <ol className="space-y-5">
            {[
              ['Do not wait', 'Warrants do not expire. Probation violations do not go away. Waiting makes it worse — it demonstrates willfulness, which courts view unfavorably.'],
              ['Do not try to handle it alone', 'Appearing at the courthouse without an attorney to address a warrant or violation puts you at a significant disadvantage. Courts and prosecutors treat unrepresented defendants differently.'],
              ['Gather any relevant documentation', 'If there is an explanation for the missed court date or the alleged violation — medical records, proof of an address change, documentation of completed requirements — collect it now.'],
              ['Call immediately', 'The office can assess your situation, determine the scope of the warrant or violation, and help you take steps to resolve it on terms that are as favorable as possible.'],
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
                Active Warrant or Probation Violation?
              </h2>
              <p className="text-slate leading-relaxed mb-2">
                These situations require immediate action. The longer you wait, the fewer options
                you have. Call now or submit a request and we will respond promptly.
              </p>
              <p className="text-slate text-sm mb-6">Serving Medina County, Wayne County, and surrounding courts.</p>
              <a href={siteConfig.phoneHref} className="btn-primary">Call Now — {siteConfig.phone}</a>
            </div>
            <div className="bg-cream rounded-xl p-6 border border-gray-200">
              <h3 className="font-serif text-lg text-navy mb-4">Request Urgent Consultation</h3>
              <ContactForm compact />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
