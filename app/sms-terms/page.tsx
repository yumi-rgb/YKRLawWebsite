import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/siteConfig'

export const metadata: Metadata = {
  alternates: { canonical: '/sms-terms/' },
  title: 'SMS Terms & Conditions | Law Office of Yu Mi Kim-Reynolds',
  description:
    'Terms for text messages from YKR Law about appointments, court dates, callbacks and case updates.',
}

export default function SmsTermsPage() {
  return (
    <>
      <section className="bg-[#0F172A] py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4">
          <p className="text-[#C7A84F] text-xs font-semibold uppercase tracking-[0.15em] mb-3">Policies</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white leading-tight">
            SMS Terms &amp; Conditions – YKR Law
          </h1>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-[#222222] leading-relaxed">
          <ul className="space-y-4">
            <li>
              <strong className="text-[#0F172A]">Program:</strong> YKR Law sends text messages about appointments,
              court dates, callbacks and case updates to people who give us their mobile number.
            </li>
            <li>
              <strong className="text-[#0F172A]">Frequency:</strong> how often we text varies.
            </li>
            <li>
              <strong className="text-[#0F172A]">Cost:</strong> message and data rates may apply.
            </li>
            <li>
              <strong className="text-[#0F172A]">Opt-out:</strong> reply STOP to stop receiving messages. Reply HELP
              for help, or contact{' '}
              <a href="mailto:yumi@ykrlaw.com" className="text-[#0F172A] underline hover:text-[#C7A84F]">yumi@ykrlaw.com</a>{' '}
              or{' '}
              <a href={siteConfig.phoneHref} className="text-[#0F172A] underline hover:text-[#C7A84F]">{siteConfig.phone}</a>.
            </li>
            <li>
              <strong className="text-[#0F172A]">Carriers:</strong> carriers are not liable for delayed or
              undelivered messages.
            </li>
            <li>
              <strong className="text-[#0F172A]">Privacy:</strong> see our{' '}
              <Link href="/privacy-policy" className="text-[#0F172A] underline hover:text-[#C7A84F]">Privacy Policy</Link>.
              We never sell or share your mobile information for marketing.
            </li>
          </ul>
        </div>
      </section>
    </>
  )
}
