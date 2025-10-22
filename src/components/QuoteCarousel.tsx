"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type QuoteCarouselProps = {
  quotes: string[];
  delay?: number;
};

export const QuoteCarousel = ({ quotes, delay = 4000 }: QuoteCarouselProps) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % quotes.length);
    }, delay);
    return () => clearInterval(timer);
  }, [quotes.length, delay]);

  return (
    <div className="relative h-16 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.p
          key={quotes[index]}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.75, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
          className="text-center text-lg text-white/70"
        >
          “{quotes[index]}”
        </motion.p>
      </AnimatePresence>
    </div>
  );
};
