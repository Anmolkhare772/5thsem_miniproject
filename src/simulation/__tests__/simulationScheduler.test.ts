import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { SimulationScheduler } from '../simulationScheduler';

describe('Simulation Scheduler Engine', () => {
  let scheduler: SimulationScheduler;

  beforeEach(() => {
    vi.useFakeTimers();
    scheduler = new SimulationScheduler();
    scheduler.updateDocState('function test() {}', 0);
  });

  afterEach(() => {
    scheduler.stop();
    vi.restoreAllMocks();
  });

  it('starts, pauses, resumes and stops correctly', () => {
    expect(scheduler.isActive()).toBe(false);

    scheduler.start();
    expect(scheduler.isActive()).toBe(true);

    scheduler.pause();
    expect(scheduler.isActive()).toBe(false);

    scheduler.resume();
    expect(scheduler.isActive()).toBe(true);

    scheduler.stop();
    expect(scheduler.isActive()).toBe(false);
  });

  it('emits generated operations on timer ticks when active', () => {
    const opCallback = vi.fn();
    scheduler.onOperation(opCallback);

    scheduler.start();
    vi.advanceTimersByTime(3500);

    expect(opCallback).toHaveBeenCalled();
  });
});
