import { describe, it, expect, beforeEach } from 'vitest';
import {
  saveStateToStorage,
  loadStateFromStorage,
  clearStorageData,
  saveUserToStorage,
  loadUserFromStorage,
} from '../storageAdapter';

describe('Storage Adapter', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('saves and restores user profile accurately', () => {
    const saved = saveUserToStorage({ id: 'user-local', name: 'Anmol' });
    expect(saved).toBe(true);

    const user = loadUserFromStorage();
    expect(user).not.toBeNull();
    expect(user?.name).toBe('Anmol');
  });

  it('saves and restores state to localStorage accurately', () => {
    const sampleState = {
      document: { content: 'test content', version: 5 },
      operations: [],
      history: [],
      activeFileId: 'file-app',
    };

    const saved = saveStateToStorage(sampleState);
    expect(saved).toBe(true);

    const loaded = loadStateFromStorage();
    expect(loaded).not.toBeNull();
    expect(loaded?.document.content).toBe('test content');
    expect(loaded?.document.version).toBe(5);
    expect(loaded?.activeFileId).toBe('file-app');
  });

  it('gracefully handles missing or corrupted localStorage data', () => {
    localStorage.setItem('syncforge:document', '{ invalid json ...');
    const loaded = loadStateFromStorage();
    expect(loaded).toBeNull();
  });

  it('clears storage data cleanly', () => {
    saveUserToStorage({ id: 'user-local', name: 'Anmol' });
    saveStateToStorage({
      document: { content: 'x', version: 1 },
      operations: [],
      history: [],
      activeFileId: 'file-index',
    });

    clearStorageData();
    expect(loadStateFromStorage()).toBeNull();
    expect(loadUserFromStorage()).toBeNull();
  });
});
