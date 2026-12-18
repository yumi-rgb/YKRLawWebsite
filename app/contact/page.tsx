import type { Metadata } from 'next'
import { siteConfig } from '@/lib/siteConfig'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  alternates: { canonical: '/contact/' },
  title: 'Contact | Kim-Reynolds Criminal Defense Medina Ohio',
  description:
    'Contact the Law Office of Yu Mi Kim-Reynolds for a confidential criminal defense consultation. Serving Medina County, Wayne County, and Northeast Ohio.',
}

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy text-cream py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-gold text-xs uppercase tracking-widest font-semibold mb-3">Contact</p>
          <h1 className="text-4xl md:text-5xl font-serif text-cream leading-tight mb-5">
            Talk to an Attorney Today
          </h1>
          <p className="text-cream/80 text-lg max-w-xl leading-relaxed">
            If you have been charged, arrested, or believe you are under investigation, reach out
            now. The earlier you have legal guidance, the more options are available to you.
            All consultations are confidential.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 pb-24 md:pb-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Contact info */}
            <div className="lg:col-span-1 space-y-8">

              <div>
                <h3 className="font-serif text-xl text-navy mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="w-9 h-9 rounded-full bg-navy/10 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-4 h-4 text-navy" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-slate uppercase tracking-wide mb-0.5">Phone</p>
                      <a href={siteConfig.phoneHref} className="text-navy font-semibold hover:text-gold transition-colors">
                        {siteConfig.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="w-9 h-9 rounded-full bg-navy/10 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-4 h-4 text-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-slate uppercase tracking-wide mb-0.5">Email</p>
                      <a href={`mailto:${siteConfig.email}`} className="text-navy font-semibold hover:text-gold transition-colors text-sm">
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="w-9 h-9 rounded-full bg-navy/10 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-4 h-4 text-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-slate uppercase tracking-wide mb-0.5">Office</p>
                      <address className="not-italic text-navy font-semibold text-sm leading-relaxed">
                        {siteConfig.address.street}<br />
                        {siteConfig.address.city}, {siteConfig.address.stateShort} {siteConfig.address.zip}
                      </address>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gold/10 border border-gold/30 rounded-lg p-5">
                <h4 className="font-semibold text-navy mb-2">After Hours</h4>
                <p className="text-sm text-slate leading-relaxed">
                  If you are calling after business hours regarding an urgent matter — a warrant,
                  an arrest, or an imminent court date — leave a detailed message and we will
                  return your call as soon as possible.
                </p>
              </div>

              <div className="bg-cream border border-gray-200 rounded-lg p-5">
                <h4 className="font-semibold text-navy mb-2">Confidentiality</h4>
                <p className="text-sm text-slate leading-relaxed">
                  What you tell us in a consultation is kept confidential. Submitting the form does not
                  create an attorney-client relationship, so please do not include details about
                  what happened. Just give us your name, phone number, the court, and your next
                  court date, and we will call you.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2 bg-cream rounded-xl p-8 border border-gray-200">
              <h2 className="font-serif text-2xl text-navy mb-6">Request a Consultation</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
