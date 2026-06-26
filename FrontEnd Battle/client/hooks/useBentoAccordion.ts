'use client';
import { useState, useEffect, useRef, useCallback } from 'react';

export function useBentoAccordion(itemCount: number) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const hoverIndexRef = useRef<number | null>(null); // Track desktop hover WITHOUT state

  useEffect(() => {
    // Set initial value
    const mq = window.matchMedia('(max-width: 768px)');
    setIsMobile(mq.matches);

    const handler = (e: MediaQueryListEvent) => {
      const nowMobile = e.matches;
      setIsMobile(nowMobile);

      // *** THE CONTEXT LOCK CONSTRAINT ***
      // If switching TO mobile and there's an active hover on desktop,
      // transfer that exact index to the mobile accordion
      if (nowMobile && hoverIndexRef.current !== null) {
        setActiveIndex(hoverIndexRef.current);
      }
      // If switching TO desktop, close accordion state
      if (!nowMobile) {
        setActiveIndex(null);
      }
    };

    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const handleDesktopHover = useCallback((index: number | null) => {
    hoverIndexRef.current = index;
  }, []);

  const toggleAccordion = useCallback((index: number) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  }, []);

  return { activeIndex, isMobile, handleDesktopHover, toggleAccordion };
}
