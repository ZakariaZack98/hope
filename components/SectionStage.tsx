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
  isDesktop: boolean;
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

  const activeIdRef = useRef(activeId);
  const isTransitioningRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  activeIdRef.current = activeId;

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  // Track viewport breakpoint (>= 1024px enables stage mode)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Sync initial URL hash (e.g. /#journey) without jumping
  useEffect(() => {
    const hashId = window.location.hash.replace(/^#/, "");
    if (hashId && sectionIds.includes(hashId)) {
      setActiveId(hashId);
      setPhase("enter");
      window.dispatchEvent(new CustomEvent("stagechange", { detail: hashId }));
    }
  }, [sectionIds]);

  useEffect(() => clearTimers, [clearTimers]);

  const goTo = useCallback(
    (targetId: string) => {
      if (!sectionIds.includes(targetId)) return;
      if (!isDesktop) {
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
    [clearTimers, isDesktop, sectionIds]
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

  // Desktop wheel, keyboard, and in-page anchor link listeners
  useEffect(() => {
    if (!isDesktop) return;

    const canScrollInternally = (direction: 1 | -1) => {
      const el = document.getElementById(activeIdRef.current);
      if (!el || el.dataset.scrollable !== "true") return false;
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

    const handleClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest(
        'a[href^="#"]'
      ) as HTMLAnchorElement | null;
      if (!link) return;
      const hashId = link.getAttribute("href")?.slice(1);
      if (hashId && sectionIds.includes(hashId)) {
        e.preventDefault();
        goTo(hashId);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleClick);
    };
  }, [goTo, isDesktop, sectionIds, step]);

  const contextValue = useMemo(
    () => ({ activeId, phase, isDesktop, goTo }),
    [activeId, phase, isDesktop, goTo]
  );

  return (
    <StageContext.Provider value={contextValue}>
      <main
        className={`relative isolate ${
          isDesktop ? "h-[100dvh] overflow-hidden" : "flex flex-col"
        }`}
      >
        <HomepageBackdrop activeId={activeId} />
        {children}
      </main>
    </StageContext.Provider>
  );
}
