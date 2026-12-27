"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { GovernanceDirector } from "./MissionAndGovernanceSection";

interface DirectorsCarouselProps {
  directors: GovernanceDirector[];
}

// বাম ও ডান দিকের শেভরণ আইকন রেন্ডারার
function ChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {direction === "left" ? (
        <path d="m15 18-6-6 6-6" />
      ) : (
        <path d="m9 18 6-6-6-6" />
      )}
    </svg>
  );
}

// CSS scroll-snap ভিত্তিক হালকা ডিরেক্টর ক্যারোসেল (তৃতীয় পক্ষের লাইব্রেরি ছাড়া)
export default function DirectorsCarousel({
  directors,
}: DirectorsCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(directors.length > 1);

  // স্ক্রল অবস্থান থেকে সক্রিয় কার্ড এবং বাটনগুলোর অবস্থা হালনাগাদ করে
  const syncScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const firstCard = el.querySelector<HTMLElement>("[data-director-card]");
    const cardWidth = firstCard ? firstCard.offsetWidth + 16 : 300;
    const nextIndex = Math.round(el.scrollLeft / cardWidth);
    const clampedIndex = Math.max(0, Math.min(directors.length - 1, nextIndex));

    setActiveIndex(clampedIndex);
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, [directors.length]);

  useEffect(() => {
    syncScrollState();
    window.addEventListener("resize", syncScrollState);
    return () => window.removeEventListener("resize", syncScrollState);
  }, [syncScrollState]);

  // নির্দিষ্ট কার্ডে স্মুথ স্ক্রল করে নিয়ে যায়
  const scrollToIndex = useCallback(
    (index: number) => {
      const el = trackRef.current;
      if (!el) return;
      const cards = el.querySelectorAll<HTMLElement>("[data-director-card]");
      const target = cards[Math.max(0, Math.min(cards.length - 1, index))];
      if (!target) return;

      el.scrollTo({
        left: target.offsetLeft - el.offsetLeft,
        behavior: "smooth",
      });
    },
    []
  );

  // পূর্ববর্তী বা পরবর্তী কার্ডে যাওয়ার হেল্পার
  const stepSlide = useCallback(
    (delta: number) => {
      const el = trackRef.current;
      if (!el) return;
      const firstCard = el.querySelector<HTMLElement>("[data-director-card]");
      const stepPx = firstCard ? firstCard.offsetWidth + 16 : 300;

      el.scrollBy({
        left: delta * stepPx,
        behavior: "smooth",
      });
    },
    []
  );

  // কিবোর্ড অ্যারো-কি দিয়ে ক্যারোসেল নিয়ন্ত্রণের সাপোর্ট
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepSlide(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepSlide(-1);
    }
  };

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Project governance directors"
      onKeyDown={handleKeyDown}
    >
      {/* পূর্ববর্তী স্লাইড বাটন (ট্যাবলেট ও ডেস্কটপে কার্ডের পাশে ভাসমান) */}
      <button
        type="button"
        onClick={() => stepSlide(-1)}
        disabled={!canPrev}
        aria-label="Previous director"
        className="hidden md:inline-flex absolute -left-3 lg:-left-5 top-[44%] z-20 min-h-[48px] min-w-[48px] -translate-y-1/2 items-center justify-center rounded-full bg-[#8B1E4F] text-white shadow-[0_6px_18px_rgba(139,30,79,0.28)] transition-all duration-200 hover:bg-[#731640] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E4F] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-35"
      >
        <ChevronIcon direction="left" />
      </button>

      {/* পরবর্তী স্লাইড বাটন */}
      <button
        type="button"
        onClick={() => stepSlide(1)}
        disabled={!canNext}
        aria-label="Next director"
        className="hidden md:inline-flex absolute -right-3 lg:-right-5 top-[44%] z-20 min-h-[48px] min-w-[48px] -translate-y-1/2 items-center justify-center rounded-full bg-[#8B1E4F] text-white shadow-[0_6px_18px_rgba(139,30,79,0.28)] transition-all duration-200 hover:bg-[#731640] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E4F] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-35"
      >
        <ChevronIcon direction="right" />
      </button>

      {/* হরাইজন্টাল স্ক্রল-স্ন্যাপ ট্র্যাক */}
      <div
        ref={trackRef}
        onScroll={syncScrollState}
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 pt-1 px-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E4F] focus-visible:ring-offset-2 rounded-2xl"
      >
        {directors.map((director) => (
          <article
            key={director.id}
            data-director-card
            className="flex basis-[86%] sm:basis-[62%] md:basis-[calc(50%-0.5rem)] lg:basis-[calc(25%-0.75rem)] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#E9CED9] bg-[#FFFCFD] shadow-[0_6px_22px_rgba(139,30,79,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D6A2B7] hover:shadow-[0_10px_28px_rgba(139,30,79,0.10)]"
          >
            {/* পোর্ট্রেট ইমেজ ফ্রেম (প্লেসহোল্ডার ইমেজ, ব্যক্তিগত ফোন/ইমেইল নেই) */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4ECEF]">
              <Image
                src={director.imageSrc}
                alt={director.imageAlt}
                width={director.imageWidth}
                height={director.imageHeight}
                sizes="(max-width: 639px) 86vw, (max-width: 767px) 62vw, (max-width: 1023px) 48vw, 24vw"
                className="h-full w-full object-cover object-top"
              />
            </div>

            {/* ডিরেক্টরের নাম, পদবি, সংক্ষিপ্ত পরিচয় ও রোল পিল */}
            <div className="flex flex-1 flex-col p-4 sm:p-5">
              <h4 className="font-serif text-[17px] font-bold leading-snug text-[#5A1231]">
                {director.name}
                <span className="block text-[14px] font-semibold text-[#7A103C]">
                  {director.credentials}
                </span>
              </h4>

              <p className="mt-1 text-[13px] font-semibold text-[#4B3540]">
                {director.role}
              </p>

              <p className="mt-2.5 mb-4 text-[13px] leading-relaxed text-[#4F3B45]">
                {director.bio}
              </p>

              <span className="mt-auto inline-flex self-start items-center rounded-full border border-[#F0CEDC] bg-[#FBEAF0] px-3 py-1 text-xs font-medium text-[#7A1841]">
                {director.badge}
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* মোবাইল কন্ট্রোল ও ডট ইন্ডিকেটর */}
      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => stepSlide(-1)}
          disabled={!canPrev}
          aria-label="Previous director"
          className="inline-flex md:hidden min-h-[48px] min-w-[48px] items-center justify-center rounded-full bg-[#8B1E4F] text-white shadow-sm transition-colors hover:bg-[#731640] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E4F] focus-visible:ring-offset-2 disabled:opacity-35"
        >
          <ChevronIcon direction="left" />
        </button>

        <div className="flex items-center gap-2" aria-label="Slide pagination">
          {directors.map((director, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={director.id}
                type="button"
                onClick={() => scrollToIndex(idx)}
                aria-label={`View director ${idx + 1}: ${director.name}`}
                aria-current={isCurrent ? "true" : undefined}
                className={`h-2.5 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E4F] focus-visible:ring-offset-2 ${
                  isCurrent
                    ? "w-7 bg-[#8B1E4F]"
                    : "w-2.5 bg-[#DCBAC8] hover:bg-[#B87C95]"
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => stepSlide(1)}
          disabled={!canNext}
          aria-label="Next director"
          className="inline-flex md:hidden min-h-[48px] min-w-[48px] items-center justify-center rounded-full bg-[#8B1E4F] text-white shadow-sm transition-colors hover:bg-[#731640] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E4F] focus-visible:ring-offset-2 disabled:opacity-35"
        >
          <ChevronIcon direction="right" />
        </button>
      </div>
    </div>
  );
}
