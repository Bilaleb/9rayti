"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MutableRefObject } from "react";

export type SimSpeed = 0.5 | 1 | 2;

export type UseLiveSimOptions = {
  /** Called once per animation frame with the scaled simulation time in seconds. */
  onFrame?: (time: number, dt: number) => void;
  /** Called by reset() before the first frame is drawn again. */
  onReset?: () => void;
};

export type LiveSim = {
  isPlaying: boolean;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  reset: () => void;
  speed: SimSpeed;
  setSpeed: (speed: SimSpeed) => void;
  timeRef: MutableRefObject<number>;
};

/**
 * Shared 60fps animation clock for the virtual labs.
 * The clock lives in a ref, so frame updates never trigger React renders.
 * dt is clamped so a backgrounded tab never causes a physics jump.
 */
export function useLiveSim(options: UseLiveSimOptions = {}): LiveSim {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeedState] = useState<SimSpeed>(1);
  const speedRef = useRef<SimSpeed>(1);
  const timeRef = useRef<number>(0) as MutableRefObject<number>;
  const onFrameRef = useRef(options.onFrame);
  const onResetRef = useRef(options.onReset);
  onFrameRef.current = options.onFrame;
  onResetRef.current = options.onReset;

  // Start playing unless the user asked for reduced motion.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;
    if (!mq?.matches) setIsPlaying(true);
  }, []);

  // Pause when the tab becomes hidden.
  useEffect(() => {
    if (typeof document === "undefined") return;
    const onVisibility = () => {
      if (document.hidden) setIsPlaying(false);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      if (document.hidden) {
        last = now;
        raf = requestAnimationFrame(step);
        return;
      }
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      const scaled = dt * speedRef.current;
      timeRef.current += scaled;
      onFrameRef.current?.(timeRef.current, scaled);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying]);

  const play = useCallback(() => setIsPlaying(true), []);
  const pause = useCallback(() => setIsPlaying(false), []);
  const toggle = useCallback(() => setIsPlaying((p) => !p), []);
  const setSpeed = useCallback((next: SimSpeed) => {
    speedRef.current = next;
    setSpeedState(next);
  }, []);
  const reset = useCallback(() => {
    timeRef.current = 0;
    onResetRef.current?.();
    onFrameRef.current?.(0, 0);
  }, []);

  return { isPlaying, play, pause, toggle, reset, speed, setSpeed, timeRef };
}
