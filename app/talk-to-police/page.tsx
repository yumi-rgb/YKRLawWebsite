import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/siteConfig'

export const metadata: Metadata = {
  alternates: { canonical: '/talk-to-police/' },
  title: 'Should You Talk to the Police? | Ohio Criminal Defense',
  description:
    'Should you talk to police after an arrest or investigation in Ohio? The honest answer — and what to say instead. From the Law Office of Yu Mi Kim-Reynolds.',
}

export default function TalkToPolice() {
  return (
    <>
      <section className="bg-[#0F172A] py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4">
          <p className="text-[#C7A84F] text-xs font-semibold uppercase tracking-[0.15em] mb-3">Resource</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white leading-tight mb-4">
            Should You Talk to the Police?
          </h1>
          <p className="text-white/60 text-lg max-w-xl">
            This is one of the most important decisions you will make after an arrest or during an investigation.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 pb-24 md:pb-16">
        <div className="max-w-3xl mx-auto px-4 space-y-10 text-[#222222] leading-relaxed">

          <div className="bg-[#FAFAFA] border-l-4 border-[#C7A84F] rounded-r-[10px] p-6">
            <p className="font-serif text-xl text-[#0F172A] mb-2">The short answer</p>
            <p className="text-[#222222]">
              No. You should not speak with police about your case without first speaking with an attorney.
              This applies whether you are innocent, whether you want to explain yourself, or whether
              you think talking will help. Invoke your right to remain silent and ask for an attorney.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-[#0F172A] mb-3">Why you have the right to remain silent</h2>
            <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
            <p className="mb-4">
              The Fifth Amendment to the United States Constitution gives you the right not to
              answer questions that could incriminate you. When police give you the Miranda warning —
              "you have the right to remain silent" — they are legally required to inform you of
              this right before a custodial interrogation.
            </p>
            <p>
              This right exists because the legal system recognizes that questioning by police is
              inherently pressured, and that people say things — even true things — that can be used
              against them in ways they did not anticipate. The right to remain silent is not a
              technicality. It is a fundamental protection.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-[#0F172A] mb-3">What people get wrong about this</h2>
            <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
            <div className="space-y-5">
              {[
                ['"I just want to explain what happened."',
                  'This is the most common reason people talk to police without a lawyer. The problem is that even an honest, accurate explanation can create inconsistencies when compared to later statements, be mischaracterized in a police report, or inadvertently confirm elements of the charge. Explain your situation to your attorney first.'],
                ['"If I don\'t talk, they\'ll think I\'m guilty."',
                  'Invoking your right to remain silent cannot be used against you at trial. A judge cannot tell a jury "the defendant refused to talk to police" as evidence of guilt. Silence is not an admission. It is a constitutional right.'],
                ['"I didn\'t do anything wrong, so I have nothing to hide."',
                  'Innocent people are convicted based on statements they made voluntarily to police. Not because they lied — but because their statements were incomplete, were misunderstood, contradicted something else, or were used to build circumstantial evidence. Being innocent does not make talking safe.'],
                ['"The officer seemed helpful and understanding."',
                  'Officers may be professional and even pleasant during questioning. Their job is still to gather evidence. A friendly conversation can still produce statements that are used to prosecute you.'],
              ].map(([myth, reality]) => (
                <div key={myth} className="bg-[#FAFAFA] border border-[#E5E7EB] rounded-[10px] p-5">
                  <p className="font-semibold text-[#0F172A] mb-2 text-sm italic">{myth}</p>
                  <p className="text-sm text-[#6B7280] leading-relaxed">{reality}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-[#0F172A] mb-3">What to say to police</h2>
            <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
            <p className="mb-5">
              You can be polite. You do not need to be hostile or confrontational. The statement to
              use is simple:
            </p>
            <div className="bg-[#0F172A] rounded-[10px] p-6 text-center">
              <p className="font-serif text-white text-xl leading-relaxed">
                "I am invoking my right to remain silent<br />and I would like to speak with an attorney."
              </p>
            </div>
            <p className="mt-5 text-sm text-[#6B7280]">
              After saying this, stop talking. Do not explain why. Do not elaborate. Do not answer
              follow-up questions. The statement is complete as it is. Wait until you have spoken
              with an attorney.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-[#0F172A] mb-3">After you are arrested</h2>
            <div className="w-8 h-0.5 bg-[#C7A84F] mb-5"></div>
            <p className="mb-4">
              Once you are in custody, police are required to stop questioning you once you clearly
              invoke your right to an attorney. If questioning continues after you have invoked this
              right, that is a constitutional violation that your attorney can raise.
            </p>
            <p>
              Contact an attorney as soon as you are able. The earlier in the process you have legal
              guidance, the more options are available to you.
            </p>
          </div>

          <div className="bg-[#FAFAFA] border border-[#E5E7EB] rounded-[16px] p-6 flex flex-col sm:flex-row items-center justify-between gap-5">
            <div>
              <p className="font-serif text-[#0F172A] text-lg mb-1">Arrested or under investigation in Northeast Ohio?</p>
              <p className="text-sm text-[#6B7280]">Call now for a confidential consultation.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a href={siteConfig.phoneHref} className="px-5 py-2.5 bg-[#0F172A] text-white font-semibold rounded-[6px] text-sm hover:bg-[#1a2744] transition-colors text-center">
                Call {siteConfig.phone}
              </a>
              <Link href="/contact" className="px-5 py-2.5 border border-[#C7A84F] text-[#C7A84F] font-semibold rounded-[6px] text-sm hover:bg-[#C7A84F] hover:text-[#0F172A] transition-all text-center">
                Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
