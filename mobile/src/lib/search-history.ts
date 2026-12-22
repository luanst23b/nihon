import { File, Paths } from 'expo-file-system';
import { Platform } from 'react-native';

export interface SearchHistoryItem {
  query: string;
  headword: string;
  meaningVi: string;
  kind: string;
  searchedAt: string;
}

const MAX_HISTORY_ITEMS = 16;
const memoryFallback = new Map<string, SearchHistoryItem[]>();

function historyFileFor(scopeKey: string): File {
  const safeScope = scopeKey.replace(/[^a-zA-Z0-9_-]/g, '_');
  return new File(Paths.document, `haru-lookup-history-${safeScope}.json`);
}

export async function loadSearchHistory(
  scopeKey = 'guest',
): Promise<SearchHistoryItem[]> {
  if (Platform.OS === 'web') {
    return memoryFallback.get(scopeKey) ?? [];
  }
  try {
    const file = historyFileFor(scopeKey);
    if (!file.exists) {
      return [];
    }
    const raw = await file.text();
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as SearchHistoryItem[]) : [];
  } catch {
    return memoryFallback.get(scopeKey) ?? [];
  }
}

export async function pushSearchHistory(
  scopeKey: string,
  entry: Omit<SearchHistoryItem, 'searchedAt'>,
): Promise<SearchHistoryItem[]> {
  const cleanQuery = entry.query.trim();
  if (!cleanQuery) {
    return loadSearchHistory(scopeKey);
  }

  const current = await loadSearchHistory(scopeKey);
  const nextItem: SearchHistoryItem = {
    query: cleanQuery,
    headword: entry.headword.trim() || cleanQuery,
    meaningVi: entry.meaningVi.trim(),
    kind: entry.kind,
    searchedAt: new Date().toISOString(),
  };

  const deduped = [
    nextItem,
    ...current.filter(
      (item) => item.query.toLowerCase() !== cleanQuery.toLowerCase(),
    ),
  ].slice(0, MAX_HISTORY_ITEMS);

  memoryFallback.set(scopeKey, deduped);

  if (Platform.OS !== 'web') {
    try {
      const file = historyFileFor(scopeKey);
      file.create({ intermediates: true, overwrite: true });
      file.write(JSON.stringify(deduped));
    } catch {
      // Ignore storage write issue and keep in-memory copy
    }
  }

  return deduped;
}

export async function clearSearchHistory(scopeKey = 'guest'): Promise<void> {
  memoryFallback.delete(scopeKey);
  if (Platform.OS === 'web') {
    return;
  }
  try {
    const file = historyFileFor(scopeKey);
    if (file.exists) {
      file.delete();
    }
  } catch {
    // Ignore file cleanup issue
  }
}

