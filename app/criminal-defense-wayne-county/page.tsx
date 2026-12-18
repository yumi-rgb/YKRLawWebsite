import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/siteConfig'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  alternates: { canonical: '/criminal-defense-wayne-county/' },
  title: 'Criminal Defense Lawyer Wayne County Ohio | YKR Law',
  description:
    'Facing criminal charges in Wayne County Ohio? The Law Office of Yu Mi Kim-Reynolds provides experienced criminal defense in Wooster, Orrville, and Wayne County courts. Call (330) 331-9172.',
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'LegalService',
  name: siteConfig.firmName,
  url: `${siteConfig.domain}/criminal-defense-wayne-county`,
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
    name: 'Wayne County',
    containedInPlace: { '@type': 'State', name: 'Ohio' },
  },
  serviceType: 'Criminal Defense',
}

const cases = [
  { title: 'OVI / DUI', href: '/ovi-dui', desc: 'OVI charges in Wayne County courts require prompt attention. Wooster Municipal Court and Wayne County Common Pleas both handle these cases.' },
  { title: 'Domestic Violence', href: '/domestic-violence', desc: 'Wayne County domestic violence cases move quickly. Protection orders can have immediate and serious consequences.' },
  { title: 'Drug Charges', href: '/drug-charges', desc: 'Drug possession and trafficking charges in Wayne County range from misdemeanor to serious felony.' },
  { title: 'Assault & Violent Offenses', href: '/assault-violent-offenses', desc: 'Assault and violent offense charges in Wayne County courts depend heavily on facts and evidence.' },
  { title: 'Theft Offenses', href: '/theft-property-crimes', desc: 'Theft and property crime charges in Wayne County vary in severity based on the value of property involved.' },
  { title: 'Bench Warrants', href: '/bench-warrants', desc: 'Outstanding warrants in Wayne County courts? Addressing a warrant proactively greatly improves your position.' },
  { title: 'Probation Violations', href: '/probation-violations-warrants', desc: 'A probation violation in Wayne County can result in incarceration. Representation at the hearing matters.' },
  { title: 'Felony Non-Support', href: '/felony-non-support', desc: 'Wayne County child support enforcement cases can result in felony non-support charges and criminal prosecution.' },
]

export default function WayneCountyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="bg-[#0F172A] py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4">
          <p className="text-[#C7A84F] text-xs font-semibold uppercase tracking-[0.15em] mb-3">
            Wayne County · Ohio
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-white leading-tight mb-5">
            Criminal Defense Lawyer<br />Wayne County, Ohio
          </h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed mb-8">
            The Law Office of Yu Mi Kim-Reynolds represents individuals facing criminal charges
            in Wayne County Court of Common Pleas, Wooster Municipal Court, Orrville Municipal
            Court, and surrounding Wayne County courts.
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
                  Representing clients in Wayne County criminal courts
                </h2>
                <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
                <div className="space-y-4 text-[#222222] leading-relaxed">
                  <p>
                    Wayne County criminal cases are handled in courts in Wooster, Orrville, and
                    other municipalities throughout the county. The Law Office of Yu Mi Kim-Reynolds
                    represents individuals in Wayne County courts for a full range of criminal matters —
                    from misdemeanors handled in Wooster Municipal Court to felony cases in the
                    Wayne County Court of Common Pleas.
                  </p>
                  <p>
                    Located in neighboring Medina County, this office regularly appears in Wayne County
                    courts. Clients in Wooster, Orrville, Rittman, Smithville, and surrounding
                    communities have access to experienced local criminal defense representation
                    without having to travel far.
                  </p>
                  <p>
                    Cases handled include OVI / DUI, domestic violence, drug charges, assault,
                    theft, probation violations, bench warrants, and enforcement-related matters
                    including felony non-support of dependents and child support contempt.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#0F172A] mb-3">Wayne County courts served</h2>
                <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { court: 'Wayne County Court of Common Pleas', detail: 'Felony cases and major criminal matters' },
                    { court: 'Wooster Municipal Court', detail: 'Misdemeanors, OVI, and local ordinance violations' },
                    { court: 'Orrville Municipal Court', detail: 'Serving Orrville and surrounding areas' },
                    { court: 'Rittman Municipal Court', detail: 'Serving Rittman and surrounding areas' },
                    { court: 'Wayne County Domestic Relations Court', detail: 'Contempt and enforcement proceedings' },
                  ].map(item => (
                    <div key={item.court} className="bg-[#FAFAFA] border border-[#E5E7EB] rounded-[10px] p-4">
                      <p className="font-semibold text-[#0F172A] text-sm mb-1">{item.court}</p>
                      <p className="text-xs text-[#6B7280]">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#0F172A] mb-3">Cases handled in Wayne County</h2>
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
                <h3 className="font-serif text-white text-lg mb-3">Charged in Wayne County?</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-5">
                  Call now or submit a request. Serving Wooster, Orrville, Rittman, and all
                  Wayne County courts. Consultations are confidential.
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
