"use client";

import React, { useState } from "react";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqAccordionProps {
  items: FaqItem[];
}

/**
 * Lightweight accessible accordion for the Parent FAQ & Handbook page.
 * Keeps `app/faq/page.tsx` as a Server Component.
 */
export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#F0DCE4]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="py-1">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full flex items-center justify-between gap-4 py-3.5 text-left group"
            >
              <span className="text-[15px] sm:text-[16px] font-semibold text-[#2B1B24] group-hover:text-[#8E1245] transition-colors">
                {item.question}
              </span>
              <span
                aria-hidden="true"
                className={`shrink-0 w-7 h-7 rounded-full border border-[#EBC7D6] bg-[#FDF1F5] text-[#8E1245] flex items-center justify-center text-lg leading-none transition-transform duration-200 ${
                  isOpen ? "rotate-45" : "rotate-0"
                }`}
              >
                +
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100 pb-4"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-[14px] sm:text-[15px] leading-[1.65] text-[#4E3D45] max-w-[78ch]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
