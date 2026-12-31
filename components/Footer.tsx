import Link from 'next/link'
import Image from 'next/image'
import { siteConfig } from '@/lib/siteConfig'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#0F172A] text-white/70 pt-16 pb-8">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Image src="/full_logo_dark.png" alt={siteConfig.firmName}
              width={364} height={193} className="h-20 w-auto mb-5 opacity-90" />
            <p className="text-sm leading-relaxed mb-4">
              Criminal defense representation for people facing charges in Medina County,
              Wayne County, Summit County, and surrounding Northeast Ohio courts.
            </p>
            <a href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 text-[#C7A84F] font-semibold text-sm hover:text-white transition-colors">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              {siteConfig.phone}
            </a>
          </div>

          {/* Criminal Defense */}
          <div>
            <h4 className="text-white text-xs font-semibold uppercase tracking-widest mb-4">Criminal Defense</h4>
            <ul className="space-y-2 text-sm">
              {[
                { l: 'OVI / DUI', h: '/ovi-dui' },
                { l: 'Domestic Violence', h: '/domestic-violence' },
                { l: 'Drug Charges', h: '/drug-charges' },
                { l: 'Assault & Violent Offenses', h: '/assault-violent-offenses' },
                { l: 'Theft & Property Crimes', h: '/theft-property-crimes' },
                { l: 'Probation Violations', h: '/probation-violations-warrants' },
                { l: 'Bench Warrants', h: '/bench-warrants' },
                { l: 'Appeals', h: '/appeals' },
              ].map(item => (
                <li key={item.h}>
                  <Link href={item.h} className="hover:text-[#C7A84F] transition-colors">{item.l}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Other services */}
          <div>
            <h4 className="text-white text-xs font-semibold uppercase tracking-widest mb-4">Other Services</h4>
            <ul className="space-y-2 text-sm mb-6">
              {[
                { l: 'Felony Non-Support', h: '/felony-non-support' },
                { l: 'Child Support Contempt', h: '/child-support-contempt' },
                { l: 'Limited-Scope Representation', h: '/limited-scope' },
                { l: 'Our Team', h: '/team' },
              ].map(item => (
                <li key={item.h}>
                  <Link href={item.h} className="hover:text-[#C7A84F] transition-colors">{item.l}</Link>
                </li>
              ))}
            </ul>
            <h4 className="text-white text-xs font-semibold uppercase tracking-widest mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              {[
                { l: 'What Happens Next', h: '/what-to-do' },
                { l: 'What is an Arraignment?', h: '/arraignment-ohio' },
                { l: 'Missed Court Date', h: '/missed-court' },
                { l: 'Should I Talk to Police?', h: '/talk-to-police' },
                { l: 'FAQ', h: '/faq' },
              ].map(item => (
                <li key={item.h}>
                  <Link href={item.h} className="hover:text-[#C7A84F] transition-colors">{item.l}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-xs font-semibold uppercase tracking-widest mb-4">Contact</h4>
            <address className="not-italic text-sm space-y-2 leading-relaxed">
              <p className="text-white/90">{siteConfig.firmName}</p>
              <p>{siteConfig.address.street}</p>
              <p>{siteConfig.address.city}, {siteConfig.address.stateShort} {siteConfig.address.zip}</p>
              <p className="pt-2">
                <a href={siteConfig.phoneHref} className="hover:text-[#C7A84F] transition-colors">
                  {siteConfig.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-[#C7A84F] transition-colors">
                  {siteConfig.email}
                </a>
              </p>
              <p>
                <a href={siteConfig.facebookUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#C7A84F] transition-colors">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M24 12a12 12 0 1 0-13.88 11.85v-8.38H7.08V12h3.04V9.36c0-3 1.79-4.67 4.53-4.67 1.31 0 2.68.24 2.68.24v2.95h-1.51c-1.49 0-1.95.92-1.95 1.87V12h3.32l-.53 3.47h-2.79v8.38A12 12 0 0 0 24 12z" />
                  </svg>
                  Follow us on Facebook
                </a>
              </p>
            </address>
            <div className="flex flex-wrap gap-3 mt-5">
              <a href={siteConfig.payInvoiceUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex px-4 py-2 border border-[#C7A84F] text-[#C7A84F] text-sm font-semibold rounded-[6px] hover:bg-[#C7A84F] hover:text-[#0F172A] transition-all">
                Pay an Invoice
              </a>
              <a href={siteConfig.payRetainerUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex px-4 py-2 border border-[#C7A84F] text-[#C7A84F] text-sm font-semibold rounded-[6px] hover:bg-[#C7A84F] hover:text-[#0F172A] transition-all">
                Pay a Retainer
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center text-xs text-white/30">
          <div className="space-y-2">
            <p>© {year} {siteConfig.firmName}. All rights reserved.</p>
            <p className="flex gap-4">
              <Link href="/privacy-policy" className="text-white/60 hover:text-[#C7A84F] transition-colors">Privacy Policy</Link>
              <Link href="/sms-terms" className="text-white/60 hover:text-[#C7A84F] transition-colors">SMS Terms &amp; Conditions</Link>
            </p>
          </div>
          <p className="max-w-xl leading-relaxed">
            <strong className="text-white/50">Disclaimer:</strong> This website is for informational
            purposes only and does not constitute legal advice or create an attorney-client relationship.
            Prior results do not guarantee a similar outcome. Attorney advertising. Responsible attorney:
            Yu Mi Kim-Reynolds, 209 N. Broadway Street, Medina, Ohio 44256.
          </p>
        </div>
      </div>
    </footer>
  )
}
