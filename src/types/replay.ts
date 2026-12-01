export interface ReplayState {
  isReplaying: boolean;
  isPaused: boolean;
  currentIndex: number;   // -1 = initial document (version 0), 0..N-1 = step index
  totalEntries: number;
  speed: number;          // 0.5x, 1x, 2x, 4x
}
