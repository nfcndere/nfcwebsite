'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { LeagueStandingRow, MatchItem, StaffMember, StandingItem } from '@/types';
import { MOCK_UPDATED_AT, mockClubOverview } from '@/lib/mock-data';
import type { ResourceStatus } from '@/lib/use-local-resource';

type StandingResponse = {
  season: { id: string; label: string } | null;
  nfc: (StandingItem & { rank: number }) | null;
  standings: LeagueStandingRow[];
};

type ClubExtras = {
  nextMatch: MatchItem | null;
  liveMatch: MatchItem | null;
  settings: Record<string, string>;
  technicalStaff: StaffMember[];
};

type ClubOverview = StandingResponse & ClubExtras;
type ClubOverviewValue = {
  data: ClubOverview | null;
  status: ResourceStatus;
  error: string | null;
  updatedAt: string | null;
  retry: () => void;
  matchStatus: ResourceStatus;
  matchError: string | null;
  matchUpdatedAt: string | null;
};

const ClubOverviewContext = createContext<ClubOverviewValue | null>(null);

export function ClubOverviewProvider({ children }: { children: ReactNode }) {
  const value: ClubOverviewValue = {
    data: mockClubOverview,
    status: 'ok',
    error: null,
    updatedAt: MOCK_UPDATED_AT,
    retry: () => {},
    matchStatus: 'ok',
    matchError: null,
    matchUpdatedAt: MOCK_UPDATED_AT,
  };
  return <ClubOverviewContext.Provider value={value}>{children}</ClubOverviewContext.Provider>;
}

export function useClubOverview() {
  const value = useContext(ClubOverviewContext);
  if (!value) throw new Error('useClubOverview doit être utilisé dans ClubOverviewProvider.');
  return value;
}
