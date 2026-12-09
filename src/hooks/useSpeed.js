import { useStoredState } from './useStoredState.js';

export const SPEED_NAMES = ['Crawl', 'Slow', 'Steady', 'Quick', 'Fast'];
const FACTORS = [2, 1.4, 1, 0.55, 0.25]; // multiplied with each instrument's own base delay

/**
 * Speed for one instrument. `name` keeps each section's setting separate,
 * `baseDelay` is the milliseconds per step at "Steady".
 */
export function useSpeed(name, baseDelay) {
  const [level, setLevel] = useStoredState(`tickwork:speed:${name}`, 2, (v) => FACTORS[v] !== undefined);
  return {
    level,
    setLevel,
    delay: Math.round(baseDelay * FACTORS[level]),
    label: SPEED_NAMES[level],
  };
}
