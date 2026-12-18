import type { Metadata } from 'next'
import { siteConfig } from '@/lib/siteConfig'

export const metadata: Metadata = {
  alternates: { canonical: '/privacy-policy/' },
  title: 'Privacy Policy | Law Office of Yu Mi Kim-Reynolds',
  description:
    'How YKR Law handles information you give us through our website, phone, email and text messages.',
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-[#0F172A] py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4">
          <p className="text-[#C7A84F] text-xs font-semibold uppercase tracking-[0.15em] mb-3">Policies</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white leading-tight">
            Privacy Policy – YKR Law
          </h1>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 space-y-6 text-[#222222] leading-relaxed">
          <p>
            YKR Law (&ldquo;we,&rdquo; &ldquo;us&rdquo;) respects your privacy. This policy explains how we handle
            information you give us through our website, phone, email and text messages.
          </p>

          <p>
            <strong className="text-[#0F172A]">Information we collect.</strong> We collect your name, phone number,
            email address, and anything else you choose to send us when you contact us, fill out a form, or text
            our office.
          </p>

          <p>
            <strong className="text-[#0F172A]">How we use it.</strong> We use your information only to respond to
            you, schedule appointments, send reminders about your matter, and provide legal services.
          </p>

          <p>
            <strong className="text-[#0F172A]">Text messaging.</strong> If you give us your mobile number, you agree
            to receive text messages from YKR Law about appointments, court dates, callbacks and your matter. How
            often we text depends on your matter. Message and data rates may apply. Reply STOP to opt out at any
            time, or HELP for help.
          </p>

          <p>
            <strong className="text-[#0F172A]">We do not sell or share your information.</strong> We do not sell,
            rent or share your personal information with third parties or affiliates for marketing or promotional
            purposes. No mobile information will be shared with third parties or affiliates for marketing or
            promotional purposes. Text messaging opt-in data and consent will not be shared with any third parties.
          </p>

          <p>
            <strong className="text-[#0F172A]">Confidentiality.</strong> Contacting us does not create an
            attorney-client relationship. Please do not send confidential details about your case by text or
            through the website until you have spoken with an attorney.
          </p>

          <p>
            <strong className="text-[#0F172A]">Contact.</strong> YKR Law,{' '}
            <a href="mailto:yumi@ykrlaw.com" className="text-[#0F172A] underline hover:text-[#C7A84F]">yumi@ykrlaw.com</a>,{' '}
            <a href={siteConfig.phoneHref} className="text-[#0F172A] underline hover:text-[#C7A84F]">{siteConfig.phone}</a>.
          </p>
        </div>
      </section>
    </>
  )
}
