'use client';

import type { LocalResourceKey } from '@/lib/mock-data';
import { getLocalResource, MOCK_UPDATED_AT } from '@/lib/mock-data';

export type ResourceStatus = 'loading' | 'ok' | 'empty' | 'stale' | 'partial' | 'error';

export function useLocalResource<T>(key: LocalResourceKey) {
  const data = getLocalResource<T>(key);
  const isEmpty = Array.isArray(data) && data.length === 0;

  return {
    data,
    status: isEmpty ? 'empty' as const : 'ok' as const,
    error: null,
    updatedAt: MOCK_UPDATED_AT,
    retry: () => {},
  };
}