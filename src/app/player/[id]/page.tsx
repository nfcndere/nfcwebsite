import { notFound } from 'next/navigation';
import { mockPlayers } from '@/lib/mock-data';
import { PlayerDetail } from '@/components/player/PlayerDetail';

export default async function PlayerPage({ params }: { params: { id: string } }) {
  const player = mockPlayers.find((item) => item.id === params.id);
  if (!player) notFound();

  return (
    <div className="py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <PlayerDetail player={player} />
      </div>
    </div>
  );
}
