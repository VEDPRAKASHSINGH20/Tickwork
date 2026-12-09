import { useCallback, useEffect, useState } from 'react';

/**
 * Playback over a list of algorithm events, shared by every visualizer.
 * `step` is how many events have been applied: 0 is the untouched input.
 */
export function usePlayback(totalSteps, { delay = 300, autoPlay = false, initialStep = 0 } = {}) {
  const [step, setStep] = useState(initialStep);
  const [isPlaying, setPlaying] = useState(autoPlay);

  useEffect(() => {
    if (!isPlaying) return undefined;
    if (step >= totalSteps) {
      setPlaying(false);
      return undefined;
    }
    const timer = setTimeout(() => setStep((s) => s + 1), delay);
    return () => clearTimeout(timer);
  }, [isPlaying, step, totalSteps, delay]);

  const seek = useCallback(
    (target) => {
      setPlaying(false);
      setStep(Math.max(0, Math.min(totalSteps, target)));
    },
    [totalSteps],
  );

  const play = useCallback(() => {
    setStep((s) => (s >= totalSteps ? 0 : s)); // pressing play at the end replays
    setPlaying(true);
  }, [totalSteps]);

  const pause = useCallback(() => setPlaying(false), []);

  return { step, isPlaying, isFinished: step >= totalSteps, play, pause, seek };
}
