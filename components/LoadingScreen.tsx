"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function LoadingScreen({ onLoaded }: { onLoaded?: () => void }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Ensure smooth load finish after assets and initial paint
    const timer = setTimeout(() => {
      setIsLoading(false);
      onLoaded?.();
    }, 600);

    return () => clearTimeout(timer);
  }, [onLoaded]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FFF9FB]"
        >
          <div className="flex flex-col items-center space-y-4">
            {/* Branded Icon / Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="w-16 h-16 rounded-full bg-[#931248] text-white flex items-center justify-center shadow-[0_10px_30px_rgba(147,18,72,0.25)] font-serif font-bold text-2xl"
            >
              H
            </motion.div>

            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
              className="text-center"
            >
              <h2 className="font-serif font-bold text-xl text-[#1F1A24] tracking-tight">
                HOPE Programme
              </h2>
              <p className="text-xs text-[#5C4B53] tracking-wider uppercase mt-1">
                Loading Experience...
              </p>
            </motion.div>

            {/* Spinner or progress bar */}
            <div className="w-32 h-1 bg-[#F2DCE5] rounded-full overflow-hidden mt-2">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="w-full h-full bg-[#931248]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
