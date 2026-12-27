"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import HomepageBackdrop from "./HomepageBackdrop";

export type StagePhase = "enter" | "exit" | "gap";

interface StageContextValue {
  activeId: string;
  phase: StagePhase;
  /** True on desktop/laptop (>= 1024px) */
  isDesktop: boolean;
  /** True on smartphone (< 768px) */
  isMobile: boolean;
  /** True when the 3-beat transition stage is active (all devices) */
  isStage: boolean;
  goTo: (id: string) => void;
}

const StageContext = createContext<StageContextValue | null>(null);

export function useStage() {
  return useContext(StageContext);
}

// Timing constants (milliseconds) for the 3-beat desktop transition
const EXIT_MS = 400; // Beat 1: outgoing section staggers out
const GAP_MS = 300; // Beat 2: clean empty ambient canvas (0.2s–0.5s) while backdrop morphs
const ENTER_LOCK_MS = 500; // Beat 3: brief lock after incoming section begins entering

export interface SectionStageProps {
  sectionIds: string[];
  children: React.ReactNode;
}

/**
 * Coordinates the 3-beat full-viewport transition stage on desktop/laptop (>= 1024px):
 *   1. Leaving section's elements stagger out
 *   2. Visually empty breathing beat (~0.3s) while HomepageBackdrop morphs
 *   3. Incoming section's elements stagger/flip in
 *
 * On mobile/tablet (< 1024px), falls back to standard native vertical scrolling.
 */
export default function SectionStage({
  sectionIds,
  children,
}: SectionStageProps) {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? "hero");
  const [phase, setPhase] = useState<StagePhase>("enter");
  const [isDesktop, setIsDesktop] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  // Stage mode is active across PC, tablet, and smartphone
  const isStage = true;

  const activeIdRef = useRef(activeId);
  const isMobileRef = useRef(isMobile);
  const isTransitioningRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  activeIdRef.current = activeId;
  isMobileRef.current = isMobile;

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  // Track breakpoints for context consumers (desktop >= 1024px, mobile < 768px)
  useEffect(() => {
    const mqDesktop = window.matchMedia("(min-width: 1024px)");
    const mqMobile = window.matchMedia("(max-width: 767px)");
    const update = () => {
      setIsDesktop(mqDesktop.matches);
      setIsMobile(mqMobile.matches);
    };
    update();
    mqDesktop.addEventListener("change", update);
    mqMobile.addEventListener("change", update);
    return () => {
      mqDesktop.removeEventListener("change", update);
      mqMobile.removeEventListener("change", update);
    };
  }, []);

  // পেজ লোড হওয়ার সময় URL hash (যেমন /#journey) অনুযায়ী সঠিক সেকশন দেখানো এবং নেস্টেড অ্যাঙ্করে স্ক্রল করা
  useEffect(() => {
    const hashId = window.location.hash.replace(/^#/, "");
    if (!hashId) return;
    if (sectionIds.includes(hashId)) {
      setActiveId(hashId);
      setPhase("enter");
      window.dispatchEvent(new CustomEvent("stagechange", { detail: hashId }));
      return;
    }
    const targetEl = document.getElementById(hashId);
    const parentSection = targetEl?.closest('[data-scrollable="true"]') as HTMLElement | null;
    if (parentSection && sectionIds.includes(parentSection.id)) {
      setActiveId(parentSection.id);
      setPhase("enter");
      window.dispatchEvent(new CustomEvent("stagechange", { detail: hashId }));
      window.setTimeout(() => {
        targetEl?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    }
  }, [sectionIds]);

  useEffect(() => clearTimers, [clearTimers]);

  const goTo = useCallback(
    (targetId: string) => {
      if (!sectionIds.includes(targetId)) return;
      if (!isStage) {
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
        return;
      }
      if (targetId === activeIdRef.current || isTransitioningRef.current) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      window.history.replaceState(null, "", `#${targetId}`);
      window.dispatchEvent(new CustomEvent("stagechange", { detail: targetId }));

      if (prefersReducedMotion) {
        setActiveId(targetId);
        setPhase("enter");
        return;
      }

      clearTimers();
      isTransitioningRef.current = true;

      // Beat 1: fade/stagger out the current section in place
      setPhase("exit");

      const t1 = window.setTimeout(() => {
        // Reset scroll offset on any scrollable section (e.g. Orientation + Footer)
        const leavingEl = document.getElementById(activeIdRef.current);
        if (leavingEl && leavingEl.scrollTop > 0) {
          leavingEl.scrollTop = 0;
        }

        // Beat 2: switch to empty canvas gap & morph backdrop smoothly
        setPhase("gap");
        setActiveId(targetId);

        const t2 = window.setTimeout(() => {
          // Beat 3: reveal incoming section with staggered entry animations
          setPhase("enter");

          const t3 = window.setTimeout(() => {
            isTransitioningRef.current = false;
          }, ENTER_LOCK_MS);
          timersRef.current.push(t3);
        }, GAP_MS);
        timersRef.current.push(t2);
      }, EXIT_MS);
      timersRef.current.push(t1);
    },
    [clearTimers, isStage, sectionIds]
  );

  const step = useCallback(
    (direction: 1 | -1) => {
      const currentIdx = sectionIds.indexOf(activeIdRef.current);
      if (currentIdx === -1) return;
      const nextIdx = currentIdx + direction;
      if (nextIdx < 0 || nextIdx >= sectionIds.length) return;
      goTo(sectionIds[nextIdx]);
    },
    [goTo, sectionIds]
  );

  // Stage wheel, touch swipe (tablet), keyboard, and in-page anchor link listeners
  useEffect(() => {
    if (!isStage) return;

    const canScrollInternally = (direction: 1 | -1) => {
      const el = document.getElementById(activeIdRef.current);
      if (!el) return false;
      // On desktop & tablet, ONLY explicitly scrollable sections (e.g. Orientation + Footer) scroll internally.
      // On smartphones, allow internal scroll if stacked cards exceed viewport height.
      const allowInternalScroll =
        el.dataset.scrollable === "true" || isMobileRef.current;
      if (!allowInternalScroll) return false;
      if (el.scrollHeight <= el.clientHeight + 2) return false;
      if (direction === 1) {
        return el.scrollTop + el.clientHeight < el.scrollHeight - 2;
      }
      return el.scrollTop > 2;
    };

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 12) return;
      const direction: 1 | -1 = e.deltaY > 0 ? 1 : -1;
      if (canScrollInternally(direction)) return;
      e.preventDefault();
      step(direction);
    };

    // Touch swipe support for tablets & smartphones (transitions when swipe starts at edge)
    let touchStartX = 0;
    let touchStartY = 0;
    let startedAtTop = true;
    let startedAtBottom = true;

    const handleTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
      startedAtTop = !canScrollInternally(-1);
      startedAtBottom = !canScrollInternally(1);
    };

    const handleTouchMove = (e: TouchEvent) => {
      const el = document.getElementById(activeIdRef.current);
      if (!el) return;
      const allowInternalScroll =
        el.dataset.scrollable === "true" || isMobileRef.current;
      if (allowInternalScroll && el.scrollHeight > el.clientHeight + 2) return;
      // Prevent native pull/rubber-band on non-scrollable stage sections
      e.preventDefault();
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const touch = e.changedTouches[0];
      if (!touch) return;
      const deltaX = touch.clientX - touchStartX;
      const deltaY = touchStartY - touch.clientY;
      if (Math.abs(deltaX) > Math.abs(deltaY)) return;
      if (Math.abs(deltaY) < 40) return;

      if (deltaY > 0 && startedAtBottom) {
        step(1);
      } else if (deltaY < 0 && startedAtTop) {
        step(-1);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        if (canScrollInternally(1)) return;
        e.preventDefault();
        step(1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        if (canScrollInternally(-1)) return;
        e.preventDefault();
        step(-1);
      } else if (e.key === "Home") {
        e.preventDefault();
        goTo(sectionIds[0]);
      } else if (e.key === "End") {
        e.preventDefault();
        goTo(sectionIds[sectionIds.length - 1]);
      }
    };

    // ইন-পেজ অ্যাঙ্কর লিঙ্কে ক্লিক করলে সরাসরি সেকশন বা স্ক্রলযোগ্য প্যারেন্ট সেকশনের ভেতরে স্মুথলি স্ক্রল করা
    const handleClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest(
        'a[href^="#"]'
      ) as HTMLAnchorElement | null;
      if (!link) return;
      const hashId = link.getAttribute("href")?.slice(1);
      if (!hashId) return;
      if (sectionIds.includes(hashId)) {
        e.preventDefault();
        goTo(hashId);
        return;
      }
      const targetEl = document.getElementById(hashId);
      const parentSection = targetEl?.closest('[data-scrollable="true"]') as HTMLElement | null;
      if (parentSection && sectionIds.includes(parentSection.id)) {
        e.preventDefault();
        const isAlreadyActive = activeIdRef.current === parentSection.id;
        if (isAlreadyActive) {
          targetEl?.scrollIntoView({ behavior: "smooth", block: "start" });
          window.history.replaceState(null, "", `#${hashId}`);
          window.dispatchEvent(new CustomEvent("stagechange", { detail: hashId }));
        } else {
          goTo(parentSection.id);
          window.setTimeout(() => {
            targetEl?.scrollIntoView({ behavior: "smooth", block: "start" });
            window.history.replaceState(null, "", `#${hashId}`);
            window.dispatchEvent(new CustomEvent("stagechange", { detail: hashId }));
          }, EXIT_MS + GAP_MS + 100);
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleClick);
    };
  }, [goTo, isStage, sectionIds, step]);

  const contextValue = useMemo(
    () => ({ activeId, phase, isDesktop, isMobile, isStage, goTo }),
    [activeId, phase, isDesktop, isMobile, isStage, goTo]
  );

  return (
    <StageContext.Provider value={contextValue}>
      <main
        className={`relative isolate ${
          isStage ? "h-[100dvh] overflow-hidden" : "flex flex-col"
        }`}
      >
        <HomepageBackdrop activeId={activeId} />
        {children}
      </main>
    </StageContext.Provider>
  );
}
