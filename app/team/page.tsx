import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { siteConfig } from '@/lib/siteConfig'

export const metadata: Metadata = {
  alternates: { canonical: '/team/' },
  title: 'Our Team | Law Office of Yu Mi Kim-Reynolds',
  description:
    'Meet the attorneys and staff at the Law Office of Yu Mi Kim-Reynolds, a criminal defense firm in Medina, Ohio serving Medina County, Wayne County, and Northeast Ohio.',
}

// Placeholder bios — replace with copy approved by Yu Mi. Add `photo` once headshots arrive.
const team: { name: string; title: string; bio: string; photo?: string; initials: string }[] = [
  {
    name: 'Yu Mi Kim-Reynolds',
    title: 'Attorney',
    initials: 'YK',
    photo: '/attorney-photo.jpg',
    bio: 'Founder of the firm. Represents clients facing criminal charges in Medina County, Wayne County, and surrounding Northeast Ohio courts.',
  },
  {
    name: 'George Bradley',
    title: 'Associate Attorney',
    initials: 'GB',
    photo: '/george-bradley.jpg',
    bio: "Handles the firm's municipal court cases, including OVI, traffic, and misdemeanor charges in Medina, Wadsworth, and Wayne County courts, working alongside Yu Mi Kim-Reynolds.",
  },
  {
    name: 'Beth Ann Moser',
    title: 'Paralegal',
    initials: 'BM',
    bio: 'Supports case preparation, discovery review, and court filings.',
  },
  {
    name: 'Rory Hendricks',
    title: 'Client Services',
    initials: 'RH',
    photo: '/rory-hendricks.jpg',
    bio: 'Handles scheduling and court filings, and keeps clients informed about upcoming dates.',
  },
  {
    name: 'Judy Jones',
    title: 'Legal Assistant',
    initials: 'JJ',
    photo: '/judy-jones.jpg',
    bio: 'Takes new-client calls and handles intake, and is often the first person you speak with when you call the office.',
  },
]

export default function TeamPage() {
  return (
    <>
      <section className="bg-[#0F172A] py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4">
          <p className="text-[#C7A84F] text-xs font-semibold uppercase tracking-[0.15em] mb-3">Our Team</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white leading-tight">
            Meet the Team
          </h1>
          <p className="text-white/60 text-lg mt-3">The people behind your defense · Medina, Ohio</p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map(person => (
              <div key={person.name}
                className="flex sm:block bg-white border border-[#E5E7EB] rounded-[16px] overflow-hidden shadow-[0_2px_8px_rgba(15,23,42,0.06)]">
                <div className="w-28 shrink-0 sm:w-auto sm:aspect-[4/5] bg-[#0F172A] flex items-center justify-center">
                  {person.photo ? (
                    <Image
                      src={person.photo}
                      alt={`${person.name} — ${person.title}, ${siteConfig.firmName}`}
                      width={480}
                      height={600}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full border-2 border-[#C7A84F] flex items-center justify-center">
                      <span className="font-serif text-xl sm:text-3xl text-[#C7A84F] tracking-wide">{person.initials}</span>
                    </div>
                  )}
                </div>
                <div className="p-4 sm:p-5">
                  <h2 className="font-serif text-lg sm:text-xl text-[#0F172A]">{person.name}</h2>
                  <p className="text-[#C7A84F] text-xs font-semibold uppercase tracking-widest mt-1 mb-3">{person.title}</p>
                  <p className="text-sm text-[#222222] leading-relaxed">{person.bio}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-[#FAFAFA] border border-[#E5E7EB] rounded-[10px] p-6 md:p-8 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
            <div>
              <h3 className="font-serif text-xl text-[#0F172A]">Talk to our office</h3>
              <p className="text-sm text-[#6B7280] mt-1">
                Call {siteConfig.phone} or email {siteConfig.email}.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 shrink-0">
              <a href={siteConfig.phoneHref}
                className="flex items-center justify-center gap-2 px-5 py-3 bg-[#0F172A] text-white font-semibold rounded-[6px] hover:bg-[#1a2744] transition-colors text-sm">
                Call Now
              </a>
              <Link href="/contact"
                className="flex items-center justify-center px-5 py-3 border border-[#C7A84F] text-[#C7A84F] font-semibold rounded-[6px] hover:bg-[#C7A84F] hover:text-[#0F172A] transition-all text-sm">
                Request Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
