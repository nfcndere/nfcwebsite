import Image from 'next/image';
import Link from 'next/link';
import { Building2, CalendarDays, MapPin, Shield, Target, Trophy, Users } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { mockClubProfile } from '@/lib/mock-data';

export default function LeClubPage() {
  return (
    <div className="bg-[#f7f8f7] pb-20 text-[#1f2937]">
      <PageHeader
        tag="LE CLUB"
        title="NGAOUNDÉRÉ"
        titleHighlight="FOOTBALL CLUB"
        description={mockClubProfile.slogan}
        backgroundImageUrl="/WhatsApp Image 2026-12-15 at 09.36.12.jpeg"
      >
        <Link href="/effectif" className="btn-dark text-xs">DÉCOUVRIR L&apos;ÉQUIPE</Link>
      </PageHeader>

      <main className="mx-auto max-w-7xl space-y-12 px-3 pt-10 sm:px-6 sm:space-y-16 lg:px-8">
        <section className="grid items-center gap-8 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-[#008751]">Notre identité</p>
            <h2 className="font-display text-2xl font-extrabold uppercase text-gray-900 sm:text-3xl">
              Le football, la ville et ses jeunes
            </h2>
            <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base">
              {mockClubProfile.presentation}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { icon: MapPin, label: mockClubProfile.city },
                { icon: Shield, label: mockClubProfile.colors },
                { icon: Building2, label: mockClubProfile.stadium },
                { icon: Trophy, label: `Saison ${mockClubProfile.season}` },
              ].map((item) => (
                <div key={item.label} className="min-h-24 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
                  <item.icon className="h-4 w-4 text-[#008751]" />
                  <p className="mt-3 text-[10px] font-bold uppercase leading-4 text-gray-800">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white p-2 shadow-sm">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image src="/WhatsApp Image 2026-12-15 at 09.36.12.jpeg" alt="Groupe du Ngaoundéré Football Club" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 46vw" />
            </div>
          </div>
        </section>

        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Trophy, label: 'Compétition', value: mockClubProfile.competition },
            { icon: CalendarDays, label: 'Phase', value: `${mockClubProfile.phase} · ${mockClubProfile.matchdays} journées` },
            { icon: Users, label: 'Clubs participants', value: `${mockClubProfile.clubsCount} clubs` },
            { icon: MapPin, label: 'Terrain communiqué', value: mockClubProfile.stadium },
          ].map((item) => (
            <article key={item.label} className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
              <item.icon className="h-4 w-4 text-[#008751]" />
              <p className="mt-3 text-[9px] font-bold uppercase tracking-widest text-gray-400">{item.label}</p>
              <p className="mt-1 text-xs font-bold leading-5 text-gray-900">{item.value}</p>
            </article>
          ))}
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          {[
            { src: '/WhatsApp Image 2026-12-15 at 09.36.12 (1).jpeg', alt: 'Préparation du groupe NFC' },
            { src: '/WhatsApp Image 2026-12-15 at 09.36.13 (1).jpeg', alt: 'Entraînement au ballon du NFC' },
            { src: '/WhatsApp Image 2026-12-15 at 09.36.13 (2).jpeg', alt: 'Moment de jeu du NFC' },
          ].map((image) => (
            <div key={image.src} className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
              <Image src={image.src} alt={image.alt} fill className="object-cover" sizes="(max-width: 640px) 100vw, 33vw" />
            </div>
          ))}
        </section>

        <section className="grid gap-4 lg:grid-cols-[.75fr_1.25fr]">
          <div className="rounded-2xl bg-[#0c130e] p-6 text-white sm:p-8">
            <Target className="h-6 w-6 text-[color:var(--nfc-yellow)]" />
            <p className="mt-6 text-[10px] font-bold uppercase tracking-widest text-[#62c99b]">Notre mission</p>
            <h2 className="mt-2 font-display text-xl font-extrabold uppercase">Faire grandir le club avec la région</h2>
            <p className="mt-4 text-sm leading-7 text-gray-300">{mockClubProfile.mission}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {mockClubProfile.values.map((value) => (
              <article key={value.title} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#008751]/10">
                  <Shield className="h-4 w-4 text-[#008751]" />
                </span>
                <h3 className="mt-5 font-display text-sm font-bold uppercase text-gray-900">{value.title}</h3>
                <p className="mt-2 text-xs leading-6 text-gray-500">{value.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-6">
            <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-[#008751]">Les forces du club</p>
            <h2 className="font-display text-2xl font-extrabold uppercase text-gray-900">Une communauté sportive complète</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {mockClubProfile.teams.map((team) => (
              <article key={team.title} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <Users className="h-5 w-5 text-[#008751]" />
                  <span className="text-[9px] font-bold text-[#008751]">{team.label}</span>
                </div>
                <h3 className="mt-5 font-display text-base font-bold uppercase text-gray-900">{team.title}</h3>
                <p className="mt-2 text-xs leading-6 text-gray-500">{team.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-10">
          <div className="mb-8">
            <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-[#008751]">Projet 2026-2027</p>
            <h2 className="font-display text-2xl font-extrabold uppercase text-gray-900">Construire la saison ensemble</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {mockClubProfile.milestones.map((milestone, index) => (
              <div key={milestone.title} className="relative border-l-2 border-[#008751]/20 pl-5">
                <span className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-[#008751]" />
                <p className="text-[9px] font-bold uppercase tracking-widest text-[#008751]">{milestone.year}</p>
                <h3 className="mt-2 font-display text-sm font-bold uppercase text-gray-900">{milestone.title}</h3>
                <p className="mt-2 text-xs leading-6 text-gray-500">{milestone.description}</p>
                {index === 2 && (
                  <Link href="/calendrier" className="mt-4 inline-block text-xs font-bold text-[#008751]">Voir le calendrier</Link>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
