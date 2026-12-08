import { useCallback, useEffect, useRef, useState } from 'react';

interface Options {
  /** Length of the slide transition in ms; input is locked for this time */
  duration?: number;
  /** When false, wheel / touch / keys do not change slides (e.g. a modal is open) */
  enabled?: boolean;
}

type Dir = 1 | -1;

/** Finds the nearest [data-scroll] ancestor that can still scroll in the given direction. */
function findScrollable(target: EventTarget | null, dir: Dir): HTMLElement | null {
  let el = target instanceof Element ? target : null;
  while (el) {
    if (el instanceof HTMLElement && el.hasAttribute('data-scroll')) {
      const max = el.scrollHeight - el.clientHeight;
      if (max > 1) {
        if (dir > 0 && el.scrollTop < max - 1) return el;
        if (dir < 0 && el.scrollTop > 1) return el;
      }
    }
    el = el.parentElement;
  }
  return null;
}

const isTyping = (t: EventTarget | null) =>
  t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));

/**
 * Full-screen slide navigation: wheel, touch swipe and keyboard.
 * Inner elements marked with `data-scroll` scroll natively first; the slide only
 * changes once they reach their edge and the gesture pauses.
 */
export function useSlider(count: number, { duration = 1000, enabled = true }: Options = {}) {
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const lockedUntil = useRef(0);
  const enabledRef = useRef(enabled);
  useEffect(() => {
    enabledRef.current = enabled;
  }, [enabled]);

  const goTo = useCallback(
    (i: number) => {
      const target = Math.max(0, Math.min(count - 1, i));
      if (target === indexRef.current) return;
      indexRef.current = target;
      lockedUntil.current = performance.now() + duration;
      setIndex(target);
    },
    [count, duration],
  );

  useEffect(() => {
    let lastWheel = 0;
    let lastDelta = 0;
    let innerScrollAt = 0;

    const onWheel = (e: WheelEvent) => {
      if (!enabledRef.current) return;
      const now = performance.now();
      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : 0;
      if (delta === 0) return;
      const dir: Dir = delta > 0 ? 1 : -1;

      // Let inner lists scroll by themselves
      if (findScrollable(e.target, dir)) {
        innerScrollAt = now;
        return;
      }
      e.preventDefault();

      const gap = now - lastWheel;
      const abs = Math.abs(delta);
      const accelerating = abs > lastDelta + 15;
      lastWheel = now;
      lastDelta = abs;

      // Swallow the inertial tail of an inner scroll or of the previous gesture
      if (now - innerScrollAt < 300) {
        innerScrollAt = now;
        return;
      }
      if (now < lockedUntil.current) return;
      if (gap < 180 && !accelerating) return;
      if (abs < 4) return;

      goTo(indexRef.current + dir);
    };

    let startY = 0;
    let startX = 0;
    let startTarget: EventTarget | null = null;
    let canInnerDown = false;
    let canInnerUp = false;

    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      startY = t.clientY;
      startX = t.clientX;
      startTarget = e.target;
      canInnerDown = !!findScrollable(e.target, 1);
      canInnerUp = !!findScrollable(e.target, -1);
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!enabledRef.current || isTyping(startTarget)) return;
      const t = e.changedTouches[0];
      const dy = startY - t.clientY;
      const dx = startX - t.clientX;
      if (Math.abs(dy) < 60 || Math.abs(dy) < Math.abs(dx)) return;
      const dir: Dir = dy > 0 ? 1 : -1;
      // The gesture began while an inner list could still scroll: it belongs to the list
      if ((dir > 0 && canInnerDown) || (dir < 0 && canInnerUp)) return;
      if (performance.now() < lockedUntil.current) return;
      goTo(indexRef.current + dir);
    };

    const onKey = (e: KeyboardEvent) => {
      if (!enabledRef.current || isTyping(e.target) || e.altKey || e.ctrlKey || e.metaKey) return;
      let next: number | null = null;
      switch (e.key) {
        case 'ArrowDown':
        case 'PageDown':
          next = indexRef.current + 1;
          break;
        case ' ':
          if (e.target instanceof HTMLButtonElement || e.target instanceof HTMLAnchorElement) return;
          next = indexRef.current + (e.shiftKey ? -1 : 1);
          break;
        case 'ArrowUp':
        case 'PageUp':
          next = indexRef.current - 1;
          break;
        case 'Home':
          next = 0;
          break;
        case 'End':
          next = count - 1;
          break;
      }
      if (next === null) return;
      const dir: Dir = next > indexRef.current ? 1 : -1;
      if ((e.key.startsWith('Arrow') || e.key.startsWith('Page')) && findScrollable(document.activeElement, dir)) return;
      e.preventDefault();
      if (performance.now() < lockedUntil.current) return;
      goTo(next);
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKey);
    };
  }, [count, goTo]);

  return { index, goTo };
}
