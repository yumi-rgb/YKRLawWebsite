import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/siteConfig'
import ContactForm from '@/components/ContactForm'
import { counselOfRecord, type Appeal } from '@/lib/appeals'

const favorable = [
  {
    title: 'Conviction thrown out',
    text: 'The appeals court found the evidence was not enough to convict. The conviction was vacated and the State could not try the case again. Attorney Kim-Reynolds was co-counsel.',
    cite: '2020-Ohio-6989',
  },
  {
    title: 'Dismissal upheld against the State',
    text: 'The trial court dismissed one felony child support charge and most of two others. The State appealed. The appeals court ruled for the defense. Small parts of the two other charges remained.',
    cite: '2024-Ohio-6065',
  },
  {
    title: 'Conviction vacated in part',
    text: 'A driving under suspension conviction was vacated because the driver was never told about the right to a jury trial. A second traffic conviction was affirmed.',
    cite: '2023-Ohio-1073',
  },
  {
    title: 'Prison sentence reversed',
    text: 'The sentence used a law that did not apply to the older offense. The State agreed, and the case went back for a new sentence. The convictions stayed in place.',
    cite: '2023-Ohio-3743',
  },
]

// Briefs written for Attorney Wesley A. Johnston, who was the attorney of record.
const briefsForOthers = [
  {
    title: 'OVI conviction reversed',
    text: 'The court found too little evidence that the client had driven the vehicle.',
    cite: '2021-Ohio-4598',
    county: 'Medina',
    url: 'https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2021/2021-Ohio-4598.pdf',
  },
  {
    title: 'Drug convictions and guilty plea set aside',
    text: 'The trial court had not told the client that pleading guilty gives up the right to a jury trial.',
    cite: '2022-Ohio-2024',
    county: 'Belmont',
    url: 'https://www.supremecourt.ohio.gov/rod/docs/pdf/7/2022/2022-Ohio-2024.pdf',
  },
  {
    title: 'Criminal mischief conviction reversed',
    text: 'The trial lawyer did not ask for an acquittal when the State failed to prove who committed the offense.',
    cite: '2023-Ohio-1076',
    county: 'Wayne',
    url: 'https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2023/2023-Ohio-1076.pdf',
  },
  {
    title: 'OVI case reversed in part',
    text: 'The State did not properly prove a prior OVI conviction, and it agreed on appeal that this was an error. The rest of the decision was affirmed.',
    cite: '2023-Ohio-4467',
    county: 'Wayne',
    url: 'https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2023/2023-Ohio-4467.pdf',
  },
]

const affirmedCount = counselOfRecord.filter((a) => a.result.startsWith('Affirmed')).length
const urlFor = (cite: string) => counselOfRecord.find((a) => a.cite === cite)?.url

function AppealTable({ rows }: { rows: Appeal[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm text-slate">
        <thead>
          <tr className="border-b border-gray-300 text-navy">
            <th scope="col" className="py-2 pr-4 font-semibold">Decision</th>
            <th scope="col" className="py-2 pr-4 font-semibold">County</th>
            <th scope="col" className="hidden sm:table-cell py-2 pr-4 font-semibold">Case number</th>
            <th scope="col" className="hidden sm:table-cell py-2 pr-4 font-semibold">Type</th>
            <th scope="col" className="py-2 font-semibold">Result</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((a) => (
            <tr key={a.cite} className="border-b border-gray-200 align-top">
              <td className="py-2 pr-4 whitespace-nowrap">
                {a.url ? (
                  <a href={a.url} target="_blank" rel="noopener noreferrer" className="text-navy underline">
                    {a.cite}
                  </a>
                ) : (
                  a.cite
                )}
              </td>
              <td className="py-2 pr-4">{a.county}</td>
              <td className="hidden sm:table-cell py-2 pr-4">{a.number}</td>
              <td className="hidden sm:table-cell py-2 pr-4">{a.type}</td>
              <td className={a.result.startsWith('Affirmed') ? 'py-2' : 'py-2 font-semibold text-navy'}>
                {a.result}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export const metadata: Metadata = {
  alternates: { canonical: '/appeals/' },
  title: 'Criminal Appeals & Post-Conviction Medina Ohio',
  description:
    'Convicted of a crime in Ohio and believe something went wrong? Learn about criminal appeals, post-conviction relief, and your options. Call the Law Office of Yu Mi Kim-Reynolds.',
}

export default function AppealsPage() {
  return (
    <>
      <section className="bg-navy text-cream py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-gold text-xs uppercase tracking-widest font-semibold mb-3">Practice Area</p>
          <h1 className="text-4xl md:text-5xl font-serif text-cream leading-tight mb-5">
            Appeals & Post-Conviction Representation
          </h1>
          <p className="text-cream/80 text-lg max-w-2xl leading-relaxed mb-8">
            A conviction is not always the end. If something went wrong during your case —
            a legal error at trial, ineffective assistance of counsel, newly discovered evidence,
            or constitutional violations — post-conviction options may be available.
            Deadlines are strict, and acting promptly matters.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href={siteConfig.phoneHref} className="btn-call">Call {siteConfig.phone}</a>
            <Link href="/contact" className="btn-secondary">Request Consultation</Link>
          </div>
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">Appeals Experience</h2>
          <span className="divider-gold"></span>
          <div className="prose-legal space-y-4">
            <p>
              <strong>{counselOfRecord.length} decided appeals in Ohio courts since 2020.</strong> Attorney
              Kim-Reynolds was counsel in each one. Other appeals are still pending.
            </p>
            <p>
              Appeals are hard to win. In {affirmedCount} of these cases the appeals court left the
              ruling against the client in place. The decisions are listed below, with links so you can
              read them for yourself. Cases about children are listed without links.
            </p>
          </div>

          <h3 className="font-serif text-2xl text-navy mt-10 mb-4">Favorable results</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {favorable.map((f) => (
              <div key={f.cite} className="bg-white rounded-lg border border-gray-200 p-5">
                <h4 className="font-semibold text-navy mb-2">{f.title}</h4>
                <p className="text-sm text-slate leading-relaxed mb-3">{f.text}</p>
                <a
                  href={urlFor(f.cite)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-navy underline"
                >
                  Read the decision, {f.cite}
                </a>
              </div>
            ))}
          </div>

          <div className="mt-8 space-y-4">
            <details className="bg-white rounded-lg border border-gray-200 p-5">
              <summary className="cursor-pointer font-semibold text-navy">
                See all {counselOfRecord.length} decisions
              </summary>
              <div className="mt-4">
                <AppealTable rows={counselOfRecord} />
              </div>
            </details>
          </div>

          <h3 className="font-serif text-2xl text-navy mt-10 mb-4">Briefs written for another attorney</h3>
          <p className="text-slate leading-relaxed mb-4">
            Attorney Kim-Reynolds also wrote appeal briefs for Attorney Wesley A. Johnston, who was the
            attorney of record. She was not counsel of record in these cases. Of 36 such appeals, 31 were
            affirmed, meaning the lower court&rsquo;s decision stood. Four with a favorable result, in full
            or in part, are described here.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {briefsForOthers.map((b) => (
              <div key={b.cite} className="bg-white rounded-lg border border-gray-200 p-5">
                <h4 className="font-semibold text-navy mb-2">{b.title}</h4>
                <p className="text-sm text-slate leading-relaxed mb-3">{b.text}</p>
                <a
                  href={b.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-navy underline"
                >
                  Read the decision, {b.cite} ({b.county} County)
                </a>
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm text-slate leading-relaxed">
            Every case is different. Past results do not guarantee or predict the outcome of any future
            case. &ldquo;Affirmed&rdquo; means the appeals court left the lower court&rsquo;s decision in
            place.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">Direct Appeals</h2>
          <span className="divider-gold"></span>
          <div className="prose-legal space-y-4">
            <p>
              A direct appeal is filed after a conviction, asking a higher court to review whether
              legal errors occurred in the trial court. In Ohio, both misdemeanor convictions from municipal court and felony convictions
              from the Court of Common Pleas are appealed to the district Court of Appeals. For
              Medina, Wayne, and Summit County cases, that is the Ninth District Court of Appeals.
            </p>
            <p>
              An appeal is not a new trial. The appellate court reviews the record of the proceedings
              below — transcripts, exhibits, motions, and rulings — and decides whether errors of law
              occurred that affected the outcome. New evidence is generally not introduced on direct
              appeal.
            </p>
            <p>
              <strong>Notice of appeal deadlines in Ohio are strict.</strong> A notice of appeal
              must typically be filed within 30 days of the judgment entry. Missing this deadline
              can forfeit your right to a direct appeal. If you were recently convicted and believe
              an error occurred, contact us immediately.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-heading mb-2">Post-Conviction Relief Options</h2>
          <span className="divider-gold"></span>
          <div className="space-y-5 mt-6">
            {[
              ['Post-Conviction Petition (R.C. 2953.21)', 'An Ohio post-conviction petition allows you to raise constitutional claims that were not properly raised on direct appeal — including claims of ineffective assistance of trial or appellate counsel, newly discovered evidence, or violations of constitutional rights. These petitions must typically be filed within 365 days of the filing of the trial transcripts.'],
              ['Motion for New Trial', 'Ohio courts may grant a new trial when newly discovered evidence exists that the defendant could not have discovered with due diligence before trial, and that evidence would likely have changed the verdict. This is a high standard, but it applies in the right cases.'],
              ['Habeas Corpus', 'Federal habeas corpus petitions under 28 U.S.C. § 2254 challenge state convictions on constitutional grounds in federal court. These are available after state remedies are exhausted and have strict filing deadlines (one year from the final state judgment in most cases).'],
              ['Sealing and Expungement', 'Some Ohio criminal records may be eligible for sealing, which removes the conviction from public access. Eligibility depends on the charge type, the outcome, and the time elapsed. Not all convictions are eligible.'],
              ['Sentence Modification', 'In some circumstances, courts retain jurisdiction to modify a sentence. This depends heavily on the specific case, the court, and when the sentence was imposed.'],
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
                Believe Something Went Wrong in Your Case?
              </h2>
              <p className="text-cream/70 leading-relaxed mb-4">
                Appeal deadlines are short. Post-conviction deadlines vary but also require
                prompt action. Call or request a consultation to review your situation.
              </p>
              <p className="text-cream/50 text-xs mb-6">
                A consultation does not commit you to proceeding. But it gives you the information
                you need to make an informed decision.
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
