"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, [data-cursor="hover"]';

export default function CursorAura() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const hasFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    if (prefersReduced || !hasFinePointer) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    let rafId = 0;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let ringX = targetX;
    let ringY = targetY;
    let visible = false;
    let hovering = false;
    let pressed = false;

    const syncState = () => {
      const ring = ringRef.current;
      const dot = dotRef.current;
      if (!ring || !dot) return;

      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;

      const ringScale = pressed ? 0.72 : hovering ? 1.55 : 1;
      const dotScale = pressed ? 0.6 : hovering ? 0.45 : 1;

      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;

      ring.dataset.hover = hovering ? "true" : "false";
      dot.style.opacity = visible ? "1" : "0";
      ring.style.opacity = visible ? "1" : "0";

      rafId = window.requestAnimationFrame(syncState);
    };

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      visible = true;

      const target = e.target instanceof Element ? e.target : null;
      hovering = Boolean(target && target.closest(INTERACTIVE_SELECTOR));
    };

    const onDown = () => {
      pressed = true;
    };

    const onUp = () => {
      pressed = false;
    };

    const onLeave = () => {
      visible = false;
      hovering = false;
      pressed = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    rafId = window.requestAnimationFrame(syncState);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50">
      <div ref={ringRef} className="site-cursor-ring" />
      <div ref={dotRef} className="site-cursor-dot" />
    </div>
  );
}