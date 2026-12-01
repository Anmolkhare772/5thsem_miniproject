import { Operation } from '../types/operation';
import { createInsertOperation, createDeleteOperation } from '../collaboration/operationFactory';
import { PHRASE_BANK } from './phraseBank';
import { getRandomCursorPosition } from './cursorSimulator';

export type OperationCallback = (op: Operation) => void;
export type CursorCallback = (userId: string, position: number) => void;

export class SimulationScheduler {
  private isRunning = false;
  private isPaused = false;
  private speed = 1.0;
  private timeouts: Map<string, NodeJS.Timeout> = new Map();
  private onOpCallbacks: Set<OperationCallback> = new Set();
  private onCursorCallbacks: Set<CursorCallback> = new Set();

  private collaboratorIds = ['collab-anmol', 'collab-rahul', 'collab-priya'];
  private currentDocContent = '';
  private currentDocVersion = 0;

  constructor() {}

  public updateDocState(content: string, version: number) {
    this.currentDocContent = content;
    this.currentDocVersion = version;
  }

  public onOperation(cb: OperationCallback) {
    this.onOpCallbacks.add(cb);
  }

  public onCursorMove(cb: CursorCallback) {
    this.onCursorCallbacks.add(cb);
  }

  public setSpeed(newSpeed: number) {
    this.speed = Math.max(0.25, Math.min(4.0, newSpeed));
  }

  public start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.isPaused = false;

    for (const userId of this.collaboratorIds) {
      this.scheduleNextAction(userId, 500);
    }
  }

  public stop() {
    this.isRunning = false;
    this.isPaused = false;
    for (const timeout of this.timeouts.values()) {
      clearTimeout(timeout);
    }
    this.timeouts.clear();
  }

  public pause() {
    if (!this.isRunning || this.isPaused) return;
    this.isPaused = true;
    for (const timeout of this.timeouts.values()) {
      clearTimeout(timeout);
    }
    this.timeouts.clear();
  }

  public resume() {
    if (!this.isRunning || !this.isPaused) return;
    this.isPaused = false;
    for (const userId of this.collaboratorIds) {
      this.scheduleNextAction(userId, 400);
    }
  }

  public isActive(): boolean {
    return this.isRunning && !this.isPaused;
  }

  private scheduleNextAction(userId: string, customDelayMs?: number) {
    if (!this.isRunning || this.isPaused) return;

    const delayMs = customDelayMs ?? this.getRandomDelay(1200, 3000);
    const scaledDelay = Math.max(100, Math.floor(delayMs / this.speed));

    const timerId = setTimeout(() => {
      if (!this.isRunning || this.isPaused) return;
      this.executeRandomAction(userId);
      this.scheduleNextAction(userId);
    }, scaledDelay);

    this.timeouts.set(userId, timerId);
  }

  private getRandomDelay(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  private executeRandomAction(userId: string) {
    const roll = Math.random();
    const docLen = this.currentDocContent.length;

    if (roll < 0.50) {
      // Action 1: Type a snippet (Insert)
      const randomPhrase = PHRASE_BANK[Math.floor(Math.random() * PHRASE_BANK.length)];
      const targetPos = Math.floor(Math.random() * (docLen + 1));

      const op = createInsertOperation({
        userId,
        position: targetPos,
        text: randomPhrase,
        baseVersion: this.currentDocVersion,
        sequence: Date.now(),
      });

      this.notifyOperation(op);
      this.notifyCursor(userId, targetPos + randomPhrase.length);
    } else if (roll < 0.75 && docLen > 5) {
      // Action 2: Delete characters
      const delLen = Math.floor(Math.random() * 4) + 1;
      const maxPos = Math.max(0, docLen - delLen);
      const targetPos = Math.floor(Math.random() * (maxPos + 1));

      const op = createDeleteOperation({
        userId,
        position: targetPos,
        length: delLen,
        baseVersion: this.currentDocVersion,
        sequence: Date.now(),
      });

      this.notifyOperation(op);
      this.notifyCursor(userId, targetPos);
    } else {
      // Action 3: Move cursor only
      const newPos = getRandomCursorPosition(docLen, Math.floor(docLen / 2));
      this.notifyCursor(userId, newPos);
    }
  }

  private notifyOperation(op: Operation) {
    for (const cb of this.onOpCallbacks) {
      cb(op);
    }
  }

  private notifyCursor(userId: string, position: number) {
    for (const cb of this.onCursorCallbacks) {
      cb(userId, position);
    }
  }
}
