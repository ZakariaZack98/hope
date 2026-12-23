"use client";

import React, { useState } from "react";

/**
 * Lightweight subscription input for batch opening alerts.
 * Shows an inline confirmation state until a backend endpoint is wired up.
 */
export default function SubscribeForm() {
  const [value, setValue] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!value.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-lg border border-[#8A5068] bg-[#3E2431] px-3.5 py-2.5 text-[12.5px] text-[#F7DCE6]">
        Thank you! We&apos;ll notify you before the next batch opens.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-[340px]">
      <label htmlFor="footer-subscribe" className="sr-only">
        Parent email or phone number
      </label>
      <input
        id="footer-subscribe"
        type="text"
        required
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Parent email or phone number"
        className="flex-1 min-w-0 rounded-l-lg border border-r-0 border-[#6B4355] bg-[#3E2431] px-3.5 py-2.5 text-[13px] text-white placeholder-[#B89CA8] focus:outline-none focus:border-[#C27390]"
      />
      <button
        type="submit"
        className="shrink-0 rounded-r-lg border border-[#A35470] bg-[#A35470] hover:bg-[#B76381] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors duration-200"
      >
        Subscribe
      </button>
    </form>
  );
}
