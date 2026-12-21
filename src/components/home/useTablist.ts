import { useRef } from 'react';
import type { KeyboardEvent } from 'react';

type Orientation = 'horizontal' | 'vertical';

/** Arrow, Home and End keys move focus and select the tab (wrapping at the ends). */
export function useTablist(
  count: number,
  orientation: Orientation,
  onSelect: (index: number) => void,
) {
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const register = (index: number) => (el: HTMLButtonElement | null) => {
    tabs.current[index] = el;
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const nextKey = orientation === 'vertical' ? 'ArrowDown' : 'ArrowRight';
    const prevKey = orientation === 'vertical' ? 'ArrowUp' : 'ArrowLeft';
    let next: number;
    if (e.key === nextKey) next = (index + 1) % count;
    else if (e.key === prevKey) next = (index - 1 + count) % count;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = count - 1;
    else return;
    e.preventDefault();
    tabs.current[next]?.focus();
    onSelect(next);
  };

  return { register, onKeyDown };
}
