"use client";

import { useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Home, BookOpen, Timer, LayoutGrid } from "lucide-react";
import { useApp } from "@/lib/store";

const TABS = [
  { value: "Accueil", labelKey: "nav.home", href: "/", icon: Home },
  { value: "Lecons", labelKey: "nav.lessons", href: "/lessons", icon: BookOpen },
  { value: "Bac blanc", labelKey: "nav.exam", href: "/exam", icon: Timer },
  { value: "Plus", labelKey: "nav.more", href: "/more", icon: LayoutGrid },
];

function indexFromPath(pathname: string | null): number {
  if (!pathname) return 0;
  if (pathname === "/") return 0;
  if (pathname.startsWith("/chat")) return -1;
  if (pathname.startsWith("/lessons")) return 1;
  if (pathname.startsWith("/exam")) return 2;
  if (pathname.startsWith("/more")) return 3;
  return 0;
}

export default function LiquidGlassToggle() {
  const router = useRouter();
  const pathname = usePathname();
  const { t } = useApp();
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
    const buttonClickHandlers: { btn: HTMLButtonElement; handler: () => void }[] = [];

    buttons.forEach((btn, i) => {
      const handler = () => {
        const href = TABS[i].href;
        const path = window.location.pathname;
        const alreadyThere = path === href;
        // A page outside the tabs (for example /stats or /lessons/slug)
        // can map to the same index as the tab. Still navigate when the
        // real path differs, so the tap is never ignored.
        if (i === currentIndexRef.current && alreadyThere) return;
        currentIndexRef.current = i;
        setActive(i, false);
        snapTo(i);
        if (!alreadyThere) router.push(href);
      };
      btn.addEventListener("click", handler);
      buttonClickHandlers.push({ btn, handler });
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
    let dragged = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let rafId: number | null = null;
    let lastTime = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");


    function setActive(index: number, moveFocus: boolean) {
      buttons.forEach((btn, i) => {
        btn.classList.toggle("active", i === index);
        btn.setAttribute("aria-selected", String(i === index));
        btn.tabIndex = i === index || (index < 0 && i === 0) ? 0 : -1;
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
      // On /chat no bottom tab is active, so hide the indicator.
      if (index < 0) {
        indicator.style.opacity = "0";
        return;
      }
      indicator.style.opacity = "1";
      // Read fresh positions so an RTL/LTR flip can never leave a stale target.
      readPositions();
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

    function readPositions() {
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
    }

    function measure() {
      readPositions();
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
      dragged = false;
      pointerStartX = e.clientX;
      pointerStartY = e.clientY;
      readPositions();
      dragStartX = state.x;
      dragStartY = state.y;
      state.dragging = true;
      toggle.classList.add("dragging");
      startLoop();
    }

    function handlePointerMove(e: PointerEvent) {
      if (!pointerActive || e.pointerId !== pointerId) return;
      const dx = e.clientX - pointerStartX;
      const dy = e.clientY - pointerStartY;
      if (!dragged && Math.abs(dx) >= 5) {
        // Capture only after real movement. A tap keeps its normal click target
        // so the tab button handles it in every browser, including Safari.
        dragged = true;
        toggle.setPointerCapture?.(e.pointerId);
      }
      const newX = dragStartX + dx;
      const minPos = positions.reduce((a, b) => (a.left < b.left ? a : b));
      const maxPos = positions.reduce((a, b) => (a.left > b.left ? a : b));
      const minX = minPos.left;
      const maxX = maxPos.left;
      const clampedX = Math.max(minX, Math.min(maxX, newX));
      state.x = clampedX;
      state.y = dragStartY + dy * 0.15;
      state.vx = 0;
      state.vy = 0;
      const progress = (clampedX - minX) / (maxX - minX || 1);
      state.width = minPos.width + (maxPos.width - minPos.width) * progress;
      state.height = minPos.height;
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
      if (!dragged) {
        // Tap: no capture was taken, so let the button click handler navigate.
        snapTo(currentIndexRef.current);
        return;
      }
      dragged = false;
      readPositions();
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
      dragged = false;
      state.dragging = false;
      toggle.classList.remove("dragging");
      toggle.releasePointerCapture?.(pointerId);
      pointerId = null;
      snapTo(currentIndexRef.current);
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight" && e.key !== "Home" && e.key !== "End") return;
      e.preventDefault();
      // In RTL the first tab is on the right, so the visual arrow keys flip.
      const rtl = getComputedStyle(toggle).direction === "rtl";
      let next = currentIndexRef.current;
      if (e.key === "ArrowRight") {
        next = rtl ? Math.max(0, next - 1) : Math.min(buttons.length - 1, next + 1);
      }
      if (e.key === "ArrowLeft") {
        next = rtl ? Math.min(buttons.length - 1, next + 1) : Math.max(0, next - 1);
      }
      if (e.key === "Home") next = 0;
      if (e.key === "End") next = buttons.length - 1;
      if (next === currentIndexRef.current) return;
      currentIndexRef.current = next;
      setActive(next, true);
      snapTo(next);
      if (TABS[next].href !== window.location.pathname) router.push(TABS[next].href);
    }

    document.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("pointerup", handlePointerUp);
    document.addEventListener("pointercancel", handlePointerCancel);
    toggle.addEventListener("pointerdown", handlePointerDown);
    toggle.addEventListener("keydown", handleKeyDown);

    const ro = new ResizeObserver(() => measure());
    ro.observe(toggle);
    buttons.forEach((btn) => ro.observe(btn));
    // The app sets dir="rtl" after mount when Arabic is saved, and the language
    // can change at runtime. A direction flip moves the tabs without changing
    // the toggle's size, so ResizeObserver does not fire. Re-measure on dir changes.
    const dirObserver = new MutationObserver(() => measure());
    dirObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["dir"],
    });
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
      buttonClickHandlers.forEach(({ btn, handler }) =>
        btn.removeEventListener("click", handler)
      );
      ro.disconnect();
      dirObserver.disconnect();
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
        btn.tabIndex = i === idx || (idx < 0 && i === 0) ? 0 : -1;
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
          grid-template-columns: repeat(4, 1fr);
          width: 100%;
          margin: 0;
          padding: 8px 4px;
          border-radius: 0;
          background: transparent;
          border: none;
          backdrop-filter: none;
          -webkit-backdrop-filter: none;
          box-shadow: none;
          overflow: hidden;
          touch-action: pan-y;
          user-select: none;
        }
        .segmented.dragging { cursor: grabbing; }
        .indicator {
          position: absolute;
          top: 6px;
          left: 0;
          height: calc(100% - 12px);
          border-radius: 10px;
          background: rgba(0, 0, 0, 0.05);
          border: 1px solid rgba(0, 0, 0, 0.08);
        }
        .dark .indicator {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: none;
          pointer-events: none;
          z-index: 0;
          transform-origin: center center;
          will-change: transform, width;
        }
        .segmented.dragging .indicator::after { display: none; }
        .option {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 4px;
          padding: 6px 4px;
          border: none;
          background: transparent;
          color: #94A3B8;
          font-size: 11px;
          font-weight: 500;
          cursor: pointer;
          border-radius: 10px;
          transition: color 0.2s ease;
        }
        .option.active { color: #FF7A00; }
        .option .label-text { white-space: nowrap; line-height: 1; }
        @media (prefers-reduced-motion: reduce) {
          .indicator { transition: transform 0.01s linear, width 0.01s linear; }
        }
      `}</style>
      <nav className="fixed inset-x-0 bottom-0 z-30 bg-white dark:bg-[#131622] border-t border-slate-200 dark:border-white/10 pb-[env(safe-area-inset-bottom)] lg:hidden">
        <div className="mx-auto w-full">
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
                <tab.icon className="h-5 w-5" strokeWidth={2} />
                <span className="label-text">{t(tab.labelKey)}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}
