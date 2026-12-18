import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/siteConfig'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  alternates: { canonical: '/criminal-defense-medina-county/' },
  title: 'Criminal Defense Lawyer Medina County Ohio | YKR Law',
  description:
    'Facing criminal charges in Medina County Ohio? The Law Office of Yu Mi Kim-Reynolds provides experienced criminal defense in Medina, Wadsworth, Brunswick, and surrounding courts. Call (330) 331-9172.',
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'LegalService',
  name: siteConfig.firmName,
  url: `${siteConfig.domain}/criminal-defense-medina-county`,
  telephone: siteConfig.phone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.stateShort,
    postalCode: siteConfig.address.zip,
    addressCountry: 'US',
  },
  areaServed: {
    '@type': 'County',
    name: 'Medina County',
    containedInPlace: { '@type': 'State', name: 'Ohio' },
  },
  serviceType: 'Criminal Defense',
}

const cases = [
  { title: 'OVI / DUI', href: '/ovi-dui', desc: 'OVI charges in Medina County courts require prompt action. License suspension begins quickly after arrest.' },
  { title: 'Domestic Violence', href: '/domestic-violence', desc: 'Domestic violence cases in Medina County often involve protection orders that have immediate consequences.' },
  { title: 'Drug Charges', href: '/drug-charges', desc: 'From misdemeanor possession to felony trafficking — Medina County drug cases can move quickly to prosecution.' },
  { title: 'Assault & Violent Offenses', href: '/assault-violent-offenses', desc: 'Medina County courts handle assault cases at both the municipal and common pleas level depending on severity.' },
  { title: 'Theft Offenses', href: '/theft-property-crimes', desc: 'Shoplifting, theft, and burglary charges in Medina County range from misdemeanor to serious felony.' },
  { title: 'Bench Warrants', href: '/bench-warrants', desc: 'Outstanding warrants in Medina County courts? Acting quickly to recall a warrant protects your options.' },
  { title: 'Probation Violations', href: '/probation-violations-warrants', desc: 'Probation violation hearings in Medina County can result in incarceration. Having representation matters.' },
  { title: 'Felony Non-Support', href: '/felony-non-support', desc: 'Medina County child support enforcement cases can escalate to felony non-support charges.' },
]

export default function MedinaCountyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="bg-[#0F172A] py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4">
          <p className="text-[#C7A84F] text-xs font-semibold uppercase tracking-[0.15em] mb-3">
            Medina County · Ohio
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-white leading-tight mb-5">
            Criminal Defense Lawyer<br />Medina County, Ohio
          </h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed mb-8">
            The Law Office of Yu Mi Kim-Reynolds represents individuals facing criminal charges
            in Medina County Court of Common Pleas, Medina Municipal Court, Wadsworth Municipal
            Court, Brunswick Municipal Court, and surrounding courts.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={siteConfig.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#C7A84F] text-[#0F172A] font-bold rounded-[6px] hover:brightness-110 transition-all">
              Call {siteConfig.phone}
            </a>
            <Link href="/contact"
              className="inline-flex items-center justify-center px-7 py-3.5 border border-white/30 text-white font-semibold rounded-[6px] hover:border-[#C7A84F] hover:text-[#C7A84F] transition-all">
              Request Consultation
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="font-serif text-2xl md:text-3xl text-[#0F172A] mb-3">
                  Representing clients in Medina County criminal courts
                </h2>
                <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
                <div className="space-y-4 text-[#222222] leading-relaxed">
                  <p>
                    If you have been arrested, charged, or summoned to appear in a Medina County court,
                    the decisions you make early in the process matter. Whether your case is in Medina
                    Municipal Court, Wadsworth Municipal Court, Brunswick Municipal Court, or the
                    Medina County Court of Common Pleas, having an attorney who regularly appears
                    in these courts is important.
                  </p>
                  <p>
                    The Law Office of Yu Mi Kim-Reynolds is located in Medina, Ohio — directly in
                    Medina County. This is not a regional office or a firm that occasionally handles
                    cases here. Criminal defense representation in Medina County courts is a core part
                    of this practice.
                  </p>
                  <p>
                    Cases handled include OVI / DUI, domestic violence, drug charges, assault, theft,
                    probation violations, bench warrants, and enforcement-related matters including
                    felony non-support of dependents and child support contempt.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#0F172A] mb-3">Medina County courts served</h2>
                <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { court: 'Medina County Court of Common Pleas', detail: 'Felony cases and major criminal matters' },
                    { court: 'Medina Municipal Court', detail: 'Misdemeanors, OVI, and local ordinance violations' },
                    { court: 'Wadsworth Municipal Court', detail: 'Serving Wadsworth and surrounding areas' },
                    { court: 'Brunswick Municipal Court', detail: 'Serving Brunswick and surrounding areas' },
                    { court: 'Lodi Municipal Court', detail: 'Serving Lodi and surrounding areas' },
                    { court: 'Medina County Domestic Relations Court', detail: 'Contempt and enforcement proceedings' },
                  ].map(item => (
                    <div key={item.court} className="bg-[#FAFAFA] border border-[#E5E7EB] rounded-[10px] p-4">
                      <p className="font-semibold text-[#0F172A] text-sm mb-1">{item.court}</p>
                      <p className="text-xs text-[#6B7280]">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#0F172A] mb-3">Cases handled in Medina County</h2>
                <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {cases.map(c => (
                    <Link key={c.href} href={c.href}
                      className="bg-white border border-[#E5E7EB] rounded-[10px] p-5 hover:border-[#C7A84F]/40 hover:shadow-[0_4px_12px_rgba(15,23,42,0.08)] transition-all group">
                      <h3 className="font-semibold text-[#0F172A] text-sm mb-2 group-hover:text-[#C7A84F] transition-colors">{c.title}</h3>
                      <p className="text-xs text-[#6B7280] leading-relaxed">{c.desc}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar CTA */}
            <div className="space-y-5">
              <div className="bg-[#0F172A] rounded-[16px] p-6">
                <h3 className="font-serif text-white text-lg mb-3">Charged in Medina County?</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-5">
                  Call now or request a consultation. The office is located in Medina, Ohio.
                  Consultations are confidential.
                </p>
                <div className="space-y-2">
                  <a href={siteConfig.phoneHref}
                    className="flex items-center justify-center gap-2 py-3 bg-[#C7A84F] text-[#0F172A] font-bold rounded-[6px] text-sm hover:brightness-110 transition-all">
                    Call {siteConfig.phone}
                  </a>
                  <Link href="/contact"
                    className="flex items-center justify-center py-3 border border-white/20 text-white font-semibold rounded-[6px] text-sm hover:border-[#C7A84F] hover:text-[#C7A84F] transition-all">
                    Request Consultation
                  </Link>
                </div>
              </div>

              <div className="bg-[#FAFAFA] border border-[#E5E7EB] rounded-[16px] p-5">
                <h4 className="font-semibold text-[#0F172A] text-xs uppercase tracking-widest mb-3">Office Location</h4>
                <address className="not-italic text-sm text-[#6B7280] space-y-1 leading-relaxed">
                  <p className="text-[#0F172A] font-medium">{siteConfig.firmName}</p>
                  <p>{siteConfig.address.street}</p>
                  <p>{siteConfig.address.city}, {siteConfig.address.stateShort} {siteConfig.address.zip}</p>
                  <p className="pt-2">
                    <a href={siteConfig.phoneHref} className="text-[#C7A84F] font-semibold hover:underline">{siteConfig.phone}</a>
                  </p>
                </address>
              </div>

              <div className="bg-white border border-[#E5E7EB] rounded-[16px] p-5">
                <h4 className="font-semibold text-[#0F172A] text-sm mb-4">Quick Message</h4>
                <ContactForm compact />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
