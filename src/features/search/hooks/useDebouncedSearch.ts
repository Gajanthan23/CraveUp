import { useCallback, useEffect, useState } from 'react';
import { normalizeSearchQuery, SEARCH_DEBOUNCE_MS } from '../utils/smartSearch';

export type DebouncedSearchState = {
  rawQuery: string;
  debouncedQuery: string;
  isDebouncing: boolean;
  setRawQuery: (text: string) => void;
  clearSearch: () => void;
};

/**
 * Updates `rawQuery` immediately on every keystroke while debouncing trimmed
 * API search queries by 400 ms. `clearSearch` resets both immediately (DEC-002).
 */
export function useDebouncedSearch(delayMs: number = SEARCH_DEBOUNCE_MS): DebouncedSearchState {
  const [rawQuery, setRawQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  const trimmedRaw = normalizeSearchQuery(rawQuery);
  const isDebouncing = trimmedRaw !== debouncedQuery;

  useEffect(() => {
    if (trimmedRaw === debouncedQuery) {
      return;
    }

    const timer = setTimeout(() => {
      setDebouncedQuery(trimmedRaw);
    }, delayMs);

    return () => {
      clearTimeout(timer);
    };
  }, [trimmedRaw, debouncedQuery, delayMs]);

  const clearSearch = useCallback(() => {
    setRawQuery('');
    setDebouncedQuery('');
  }, []);

  return {
    rawQuery,
    debouncedQuery,
    isDebouncing,
    setRawQuery,
    clearSearch,
  };
}
