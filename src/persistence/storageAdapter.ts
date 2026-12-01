import { STORAGE_KEYS } from './storageKeys';
import { DocumentState } from '../types/document';
import { Operation } from '../types/operation';
import { HistoryEntry } from '../types/history';

export interface SavedState {
  document: DocumentState;
  operations: Operation[];
  history: HistoryEntry[];
  activeFileId: string;
}

export interface SavedUser {
  id: string;
  name: string;
}

/**
 * Save user profile to localStorage.
 */
export function saveUserToStorage(user: SavedUser): boolean {
  try {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    return true;
  } catch (err) {
    console.warn('[SyncForge Storage] Error saving user to localStorage:', err);
    return false;
  }
}

/**
 * Load user profile from localStorage.
 */
export function loadUserFromStorage(): SavedUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USER);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.name === 'string' && parsed.name.trim().length > 0) {
      return {
        id: parsed.id || 'user-local',
        name: parsed.name.trim(),
      };
    }
  } catch (err) {
    console.warn('[SyncForge Storage] Corrupted user data in localStorage:', err);
  }
  return null;
}

/**
 * Save state slice to localStorage safely.
 */
export function saveStateToStorage(state: SavedState): boolean {
  try {
    localStorage.setItem(STORAGE_KEYS.DOCUMENT, JSON.stringify(state.document));
    localStorage.setItem(STORAGE_KEYS.OPERATIONS, JSON.stringify(state.operations));
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(state.history));
    localStorage.setItem(STORAGE_KEYS.ACTIVE_FILE, state.activeFileId);
    return true;
  } catch (err) {
    console.warn('[SyncForge Storage] Error saving to localStorage:', err);
    return false;
  }
}

/**
 * Load state slice from localStorage safely, with corruption fallback.
 */
export function loadStateFromStorage(): SavedState | null {
  try {
    const rawDoc = localStorage.getItem(STORAGE_KEYS.DOCUMENT);
    const rawOps = localStorage.getItem(STORAGE_KEYS.OPERATIONS);
    const rawHistory = localStorage.getItem(STORAGE_KEYS.HISTORY);
    const activeFileId = localStorage.getItem(STORAGE_KEYS.ACTIVE_FILE) || 'file-index';

    if (!rawDoc || !rawOps || !rawHistory) {
      return null;
    }

    const document = JSON.parse(rawDoc);
    const operations = JSON.parse(rawOps);
    const history = JSON.parse(rawHistory);

    if (
      typeof document?.content === 'string' &&
      typeof document?.version === 'number' &&
      Array.isArray(operations) &&
      Array.isArray(history)
    ) {
      return {
        document,
        operations,
        history,
        activeFileId,
      };
    }
  } catch (err) {
    console.warn('[SyncForge Storage] Corrupted localStorage data encountered. Falling back to fresh initial state.', err);
  }
  return null;
}

/**
 * Clear all SyncForge local storage data.
 */
export function clearStorageData(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.DOCUMENT);
    localStorage.removeItem(STORAGE_KEYS.OPERATIONS);
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
    localStorage.removeItem(STORAGE_KEYS.SETTINGS);
    localStorage.removeItem(STORAGE_KEYS.ACTIVE_FILE);
    localStorage.removeItem(STORAGE_KEYS.USER);
  } catch (err) {
    console.warn('[SyncForge Storage] Error clearing localStorage:', err);
  }
}
