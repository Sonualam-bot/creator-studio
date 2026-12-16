import { act, renderHook } from '@testing-library/react';
import { MS_PER_SECOND } from '@/utils/constants';
import { useCountdown } from './useCountdown';

describe('useCountdown', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('counts down to zero and stops', () => {
    const { result } = renderHook(() => useCountdown(2));
    expect(result.current.secondsLeft).toBe(2);

    act(() => vi.advanceTimersByTime(MS_PER_SECOND * 3));
    expect(result.current.secondsLeft).toBe(0);
    expect(result.current.isRunning).toBe(false);
  });

  it('restarts from the full duration', () => {
    const { result } = renderHook(() => useCountdown(2));
    act(() => vi.advanceTimersByTime(MS_PER_SECOND * 2));
    act(() => result.current.restart());
    expect(result.current.secondsLeft).toBe(2);
  });
});
