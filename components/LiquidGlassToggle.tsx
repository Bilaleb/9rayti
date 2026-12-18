"use client";

import { useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";

const TABS = [
  { value: "Accueil", emoji: "🏠", label: "Accueil", href: "/" },
  { value: "9ray AI", emoji: "🤖", label: "9ray AI", href: "/chat" },
  { value: "Lecons", emoji: "📚", label: "Lecons", href: "/lessons" },
  { value: "Bac Blanc", emoji: "📝", label: "Bac Blanc", href: "/exam" },
  { value: "Plus", emoji: "➕", label: "Plus", href: "/more" },
];

function indexFromPath(pathname: string | null): number {
  if (!pathname) return 0;
  if (pathname === "/") return 0;
  if (pathname.startsWith("/chat")) return 1;
  if (pathname.startsWith("/lessons")) return 2;
  if (pathname.startsWith("/exam")) return 3;
  if (pathname.startsWith("/more")) return 4;
  return 0;
}

export default function LiquidGlassToggle() {
  const router = useRouter();
  const pathname = usePathname();
  const toggleRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLButtonElement[]>([]);
  const currentIndexRef = useRef(0);
  const snapToRef = useRef<(index: number) => void>(() => {});

  useEffect(() => {
    const toggleEl = toggleRef.current;
    const indicatorEl = indicatorRef.current;
    if (!toggleEl || !indicatorEl) return;
    const toggle = toggleEl as HTMLDivElement;
    const indicator = indicatorEl as HTMLDivElement;

    const buttons = buttonsRef.current;

    buttons.forEach((btn, i) => {
      btn.addEventListener("click", () => {
        if (i === currentIndexRef.current) return;
        currentIndexRef.current = i;
        setActive(i, false);
        snapTo(i);
        if (TABS[i].href !== window.location.pathname) router.push(TABS[i].href);
      });
    });

    const STIFFNESS = 0.16;
    const DAMPING = 0.72;
    const MAX_STRETCH = 0.55;
    const SKEW_FACTOR = 0.055;

    const state = {
      x: 0,
      y: 0,
      width: 0,
      height: 0,
      targetX: 0,
      targetY: 0,
      targetWidth: 0,
      targetHeight: 0,
      vx: 0,
      vy: 0,
      stretchedWidth: 0,
      scaleX: 1,
      skew: 0,
      dragging: false,
    };

    const positions: { left: number; width: number; top: number; height: number }[] = [];
    let pointerId: number | null = null;
    let pointerStartX = 0;
    let pointerStartY = 0;
    let pointerActive = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let rafId: number | null = null;
    let lastTime = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function setActive(index: number, moveFocus: boolean) {
      buttons.forEach((btn, i) => {
        btn.classList.toggle("active", i === index);
        btn.setAttribute("aria-selected", String(i === index));
        btn.tabIndex = i === index ? 0 : -1;
      });
      if (moveFocus && buttons[index]) buttons[index].focus();
    }

    function applyBlob() {
      const extra = state.stretchedWidth - state.width;
      const drawLeft = state.x - extra / 2;
      indicator.style.width = state.stretchedWidth + "px";
      indicator.style.transform =
        "translateX(" +
        drawLeft +
        "px) skewX(" +
        state.skew +
        "deg) scaleX(" +
        state.scaleX +
        ")";
    }

    function startLoop() {
      if (rafId !== null) return;
      lastTime = performance.now();
      const loop = (now: number) => {
        const dt = Math.min((now - lastTime) / 16.6667, 2);
        lastTime = now;
        if (!state.dragging) {
          state.vx += (state.targetX - state.x) * STIFFNESS * dt;
          state.vy += (state.targetY - state.y) * STIFFNESS * dt;
          state.vx *= Math.pow(DAMPING, dt);
          state.vy *= Math.pow(DAMPING, dt);
          state.x += state.vx * dt;
          state.y += state.vy * dt;
          const wDiff = state.targetWidth - state.width;
          state.width += wDiff * 0.18 * dt;
          const hDiff = state.targetHeight - state.height;
          state.height += hDiff * 0.18 * dt;
          state.scaleX += (1 - state.scaleX) * 0.2 * dt;
          state.skew += (0 - state.skew) * 0.2 * dt;
          state.stretchedWidth = state.width * state.scaleX;
        }
        applyBlob();
        const settled =
          Math.abs(state.x - state.targetX) < 0.5 &&
          Math.abs(state.vx) < 0.5 &&
          Math.abs(state.width - state.targetWidth) < 0.5;
        if (!settled || state.dragging) {
          rafId = requestAnimationFrame(loop);
        } else {
          rafId = null;
        }
      };
      rafId = requestAnimationFrame(loop);
    }

    function snapTo(index: number) {
      const pos = positions[index];
      if (!pos) return;
      if (reducedMotion.matches) {
        state.x = pos.left;
        state.y = pos.top;
        state.width = pos.width;
        state.height = pos.height;
        state.targetX = pos.left;
        state.targetY = pos.top;
        state.targetWidth = pos.width;
        state.targetHeight = pos.height;
        state.vx = 0;
        state.vy = 0;
        state.scaleX = 1;
        state.skew = 0;
        state.stretchedWidth = pos.width;
        applyBlob();
        return;
      }
      state.targetX = pos.left;
      state.targetY = pos.top;
      state.targetWidth = pos.width;
      state.targetHeight = pos.height;
      state.vx = 0;
      state.vy = 0;
      state.scaleX = 1;
      state.skew = 0;
      startLoop();
    }

    function measure() {
      const toggleRect = toggle.getBoundingClientRect();
      const borderLeft = parseFloat(getComputedStyle(toggle).borderLeftWidth) || 0;
      const borderTop = parseFloat(getComputedStyle(toggle).borderTopWidth) || 0;
      const originX = toggleRect.left + borderLeft;
      const originY = toggleRect.top + borderTop;
      positions.length = 0;
      buttons.forEach((btn) => {
        const r = btn.getBoundingClientRect();
        positions.push({
          left: r.left - originX,
          width: r.width,
          top: r.top - originY,
          height: r.height,
        });
      });
      const idx = currentIndexRef.current;
      if (positions[idx]) {
        state.x = positions[idx].left;
        state.y = positions[idx].top;
        state.width = positions[idx].width;
        state.height = positions[idx].height;
        state.targetX = positions[idx].left;
        state.targetY = positions[idx].top;
        state.targetWidth = positions[idx].width;
        state.targetHeight = positions[idx].height;
        state.stretchedWidth = positions[idx].width;
        applyBlob();
      }
    }

    function nearestIndex(x: number, direction: number): number {
      let best = 0;
      let bestDist = Infinity;
      positions.forEach((p, i) => {
        const center = p.left + p.width / 2;
        const dist = Math.abs(center - x);
        if (dist < bestDist - 0.5 || (Math.abs(dist - bestDist) <= 0.5 && direction !== 0 && Math.sign(center - x) === -direction)) {
          bestDist = dist;
          best = i;
        }
      });
      return best;
    }

    function handlePointerDown(e: PointerEvent) {
      if (reducedMotion.matches) return;
      pointerId = e.pointerId;
      pointerActive = true;
      pointerStartX = e.clientX;
      pointerStartY = e.clientY;
      dragStartX = state.x;
      dragStartY = state.y;
      toggle.setPointerCapture?.(e.pointerId);
      state.dragging = true;
      toggle.classList.add("dragging");
      startLoop();
    }

    function handlePointerMove(e: PointerEvent) {
      if (!pointerActive || e.pointerId !== pointerId) return;
      const dx = e.clientX - pointerStartX;
      const dy = e.clientY - pointerStartY;
      const newX = dragStartX + dx;
      const first = positions[0];
      const last = positions[positions.length - 1];
      const minX = first.left;
      const maxX = last.left;
      const clampedX = Math.max(minX, Math.min(maxX, newX));
      state.x = clampedX;
      state.y = dragStartY + dy * 0.15;
      state.vx = 0;
      state.vy = 0;
      const progress = (clampedX - minX) / (maxX - minX || 1);
      state.width = first.width + (last.width - first.width) * progress;
      state.height = first.height;
      const stretch = Math.min(Math.abs(dx) / 200, MAX_STRETCH);
      state.scaleX = 1 + stretch;
      state.skew = dx * SKEW_FACTOR;
      state.stretchedWidth = state.width * state.scaleX;
      state.targetWidth = state.width;
      applyBlob();
    }

    function handlePointerUp(e: PointerEvent) {
      if (!pointerActive || e.pointerId !== pointerId) return;
      pointerActive = false;
      const dx = e.clientX - pointerStartX;
      state.dragging = false;
      toggle.classList.remove("dragging");
      toggle.releasePointerCapture?.(pointerId);
      pointerId = null;
      if (Math.abs(dx) < 5) {
        // Tap: let the click handler finish the navigation.
        snapTo(currentIndexRef.current);
        return;
      }
      const direction = dx > 5 ? -1 : dx < -5 ? 1 : 0;
      const idx = nearestIndex(state.x + state.width / 2, direction);
      currentIndexRef.current = idx;
      setActive(idx, false);
      snapTo(idx);
      if (TABS[idx].href !== window.location.pathname) router.push(TABS[idx].href);
    }

    function handlePointerCancel(e: PointerEvent) {
      if (e.pointerId !== pointerId) return;
      pointerActive = false;
      state.dragging = false;
      toggle.classList.remove("dragging");
      pointerId = null;
      snapTo(currentIndexRef.current);
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight" && e.key !== "Home" && e.key !== "End") return;
      e.preventDefault();
      let next = currentIndexRef.current;
      if (e.key === "ArrowRight") next = Math.min(buttons.length - 1, next + 1);
      if (e.key === "ArrowLeft") next = Math.max(0, next - 1);
      if (e.key === "Home") next = 0;
      if (e.key === "End") next = buttons.length - 1;
      if (next === currentIndexRef.current) return;
      currentIndexRef.current = next;
      setActive(next, true);
      snapTo(next);
      if (TABS[next].href !== pathname) router.push(TABS[next].href);
    }

    document.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("pointerup", handlePointerUp);
    document.addEventListener("pointercancel", handlePointerCancel);
    toggle.addEventListener("pointerdown", handlePointerDown);
    toggle.addEventListener("keydown", handleKeyDown);

    const ro = new ResizeObserver(() => measure());
    ro.observe(toggle);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => measure());
    }
    requestAnimationFrame(() => measure());

    const initial = indexFromPath(pathname);
    currentIndexRef.current = initial;
    setActive(initial, false);
    snapTo(initial);

    snapToRef.current = snapTo;

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("pointercancel", handlePointerCancel);
      toggle.removeEventListener("pointerdown", handlePointerDown);
      toggle.removeEventListener("keydown", handleKeyDown);
      ro.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const idx = indexFromPath(pathname);
    if (idx !== currentIndexRef.current) {
      currentIndexRef.current = idx;
      // update active classes
      const buttons = buttonsRef.current;
      buttons.forEach((btn, i) => {
        btn.classList.toggle("active", i === idx);
        btn.setAttribute("aria-selected", String(i === idx));
        btn.tabIndex = i === idx ? 0 : -1;
      });
      snapToRef.current(idx);
    }
  }, [pathname]);

  return (
    <>
      <style jsx global>{`
        .segmented {
          position: relative;
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          width: min(420px, 100%);
          margin: 0 auto;
          padding: 4px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.18);
          border: 1px solid rgba(255, 255, 255, 0.35);
          backdrop-filter: blur(18px) saturate(1.4);
          -webkit-backdrop-filter: blur(18px) saturate(1.4);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.4);
          overflow: hidden;
          touch-action: pan-y;
          user-select: none;
        }
        .segmented.dragging { cursor: grabbing; }
        .indicator {
          position: absolute;
          top: 4px;
          left: 0;
          height: calc(100% - 8px);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.55);
          border: 1px solid rgba(255, 255, 255, 0.6);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.7);
          pointer-events: none;
          z-index: 0;
          transform-origin: center center;
          will-change: transform, width;
        }
        .segmented.dragging .indicator::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.35), transparent 70%);
          animation: pulse 0.6s ease-out;
        }
        @keyframes pulse {
          0% { opacity: 0.8; transform: scale(0.9); }
          100% { opacity: 0; transform: scale(1.3); }
        }
        .option {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 10px 8px;
          border: none;
          background: transparent;
          color: rgba(15, 23, 42, 0.75);
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          border-radius: 999px;
          transition: color 0.2s ease;
        }
        .option.active { color: #0f172a; }
        .option .emoji { font-size: 1rem; line-height: 1; }
        .option .label-text { white-space: nowrap; }
        @supports not (backdrop-filter: blur(1px)) {
          .segmented { background: rgba(255, 255, 255, 0.92); }
        }
        @media (max-width: 480px) {
          .segmented { width: 100%; }
          .option { padding: 8px 4px; font-size: 0.78rem; gap: 4px; }
          .option .label-text { display: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .indicator { transition: transform 0.15s ease, width 0.15s ease; }
          .segmented.dragging .indicator::after { animation: none; }
        }
      `}</style>
      <nav className="liquid-glass-nav fixed inset-x-0 bottom-0 z-30 pb-[env(safe-area-inset-bottom)]">
        <div className="mx-auto w-full max-w-2xl px-4 lg:max-w-5xl">
          <div
            className="segmented"
            ref={toggleRef}
            role="tablist"
            aria-label="Main navigation"
          >
            <div className="indicator" ref={indicatorRef} aria-hidden="true" />
            {TABS.map((tab, index) => (
              <button
                key={tab.value}
                ref={(el) => {
                  if (el) buttonsRef.current[index] = el;
                }}
                className={"option" + (index === 0 ? " active" : "")}
                type="button"
                role="tab"
                data-value={tab.value}
                aria-selected={index === 0}
                tabIndex={index === 0 ? 0 : -1}
              >
                <span className="emoji">{tab.emoji}</span>
                <span className="label-text">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}
