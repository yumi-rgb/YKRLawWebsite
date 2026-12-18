import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/siteConfig'

export const metadata: Metadata = {
  alternates: { canonical: '/courts-served/' },
  title: 'Courts Served – Medina, Wayne & Summit County',
  description:
    'The Law Office of Yu Mi Kim-Reynolds handles criminal defense in Medina County, Wayne County, Summit County, and surrounding Northeast Ohio courts. See the full list of courts served.',
}

const courts = [
  {
    county: 'Medina County',
    courts: [
      {
        name: 'Medina County Court of Common Pleas',
        type: 'General Division',
        address: '93 Public Square, Medina, OH 44256',
        notes: 'Handles felony criminal cases and jury trials for Medina County.',
      },
      {
        name: 'Medina Municipal Court',
        type: 'Municipal',
        address: '135 N. Elmwood Ave., Medina, OH 44256',
        notes: 'Handles misdemeanor criminal cases, traffic violations, and arraignments for Medina city.',
      },
      {
        name: 'Wadsworth Municipal Court',
        type: 'Municipal',
        address: '120 Maple St., Wadsworth, OH 44281',
        notes: 'Handles misdemeanors and traffic violations for Wadsworth and surrounding areas.',
      },
      {
        name: 'Brunswick Municipal Court',
        type: 'Municipal',
        address: '4095 Center Rd., Brunswick, OH 44212',
        notes: 'Handles misdemeanors, OVI cases, and traffic violations for Brunswick area.',
      },
    ],
  },
  {
    county: 'Wayne County',
    courts: [
      {
        name: 'Wayne County Court of Common Pleas',
        type: 'General Division',
        address: '107 W. Liberty St., Wooster, OH 44691',
        notes: 'Handles all felony criminal cases in Wayne County.',
      },
      {
        name: 'Wooster Municipal Court',
        type: 'Municipal',
        address: '215 N. Grant St., Wooster, OH 44691',
        notes: 'Handles misdemeanor criminal cases, traffic violations, and arraignments for Wayne County.',
      },
      {
        name: 'Orrville Municipal Court',
        type: 'Municipal',
        address: '225 N. Main St., Orrville, OH 44667',
        notes: 'Handles misdemeanors and traffic matters for Orrville and surrounding areas.',
      },
    ],
  },
  {
    county: 'Summit County',
    courts: [
      {
        name: 'Summit County Court of Common Pleas',
        type: 'General Division',
        address: '209 S. High St., Akron, OH 44308',
        notes: 'Handles all felony criminal cases in Summit County.',
      },
      {
        name: 'Akron Municipal Court',
        type: 'Municipal',
        address: '217 S. High St., Akron, OH 44308',
        notes: 'Handles misdemeanor criminal cases and traffic violations for the City of Akron.',
      },
      {
        name: 'Cuyahoga Falls Municipal Court',
        type: 'Municipal',
        address: '2310 Second St., Cuyahoga Falls, OH 44221',
        notes: 'Handles misdemeanor cases for Cuyahoga Falls and surrounding areas.',
      },
      {
        name: 'Stow Municipal Court',
        type: 'Municipal',
        address: '3760 Darrow Rd., Stow, OH 44224',
        notes: 'Handles misdemeanor cases for Stow, Hudson, Munroe Falls area.',
      },
    ],
  },
]

export default function CourtsServedPage() {
  return (
    <>
      <section className="bg-navy text-cream py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-gold text-xs uppercase tracking-widest font-semibold mb-3">Service Area</p>
          <h1 className="text-4xl md:text-5xl font-serif text-cream leading-tight mb-5">
            Courts We Serve in Northeast Ohio
          </h1>
          <p className="text-cream/80 text-lg max-w-2xl leading-relaxed mb-8">
            The Law Office of Yu Mi Kim-Reynolds regularly handles cases in Medina County, Wayne County, Summit County,
            and surrounding Northeast Ohio courts. Local experience — knowing the courts, the judges,
            and the prosecutors — matters in practice, not just in theory.
          </p>
          <Link href="/contact" className="btn-secondary">Request Consultation</Link>
        </div>
      </section>

      {courts.map((group) => (
        <section key={group.county} className="bg-white py-14 border-b border-gray-100">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="section-heading mb-2">{group.county}</h2>
            <span className="divider-gold"></span>
            <div className="space-y-4 mt-6">
              {group.courts.map((court) => (
                <div key={court.name} className="bg-cream rounded-lg border border-gray-200 p-5">
                  <div className="flex flex-wrap justify-between items-start gap-2 mb-1">
                    <h4 className="font-semibold text-navy">{court.name}</h4>
                    <span className="text-xs bg-navy/10 text-navy px-2 py-0.5 rounded-full">{court.type}</span>
                  </div>
                  <p className="text-xs text-slate mb-2">{court.address}</p>
                  <p className="text-sm text-slate leading-relaxed">{court.notes}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="bg-cream py-16 pb-24 md:pb-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="section-heading mb-2">Charged in Another County?</h2>
          <span className="divider-gold mx-auto"></span>
          <p className="prose-legal max-w-xl mx-auto mt-4 mb-6">
            If you were charged in a court not listed above but in Northeast Ohio, call us.
            We may be able to help or connect you with the right resources for your county.
          </p>
          <a href={siteConfig.phoneHref} className="btn-primary">
            Call {siteConfig.phone}
          </a>
        </div>
      </section>
    </>
  )
}
