import { notFound } from 'next/navigation';
import { mockMatches } from '@/lib/mock-data';
import { MatchDetail } from '@/components/match/MatchDetail';

export default async function MatchPage({ params }: { params: { id: string } }) {
  const match = mockMatches.find((item) => item.id === params.id);
  if (!match) notFound();

  return (
    <div className="py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <MatchDetail match={match} />
      </div>
    </div>
  );
}
