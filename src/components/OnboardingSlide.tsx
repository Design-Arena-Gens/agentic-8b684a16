"use client";

import { motion } from "framer-motion";
import Link from "next/link";

type OnboardingSlideProps = {
  title: string;
  description: string;
  isActive: boolean;
  index: number;
  total: number;
};

export const OnboardingSlide = ({
  title,
  description,
  isActive,
  index,
  total
}: OnboardingSlideProps) => {
  return (
    <motion.div
      className={`max-w-3xl text-center transition duration-700 ${
        isActive ? "opacity-100" : "opacity-0"
      }`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: isActive ? 1 : 0.25, y: isActive ? 0 : 10 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
    >
      <p className="mb-8 text-sm uppercase tracking-[0.6em] text-white/60">
        {index + 1} / {total}
      </p>
      <h1 className="font-display text-4xl font-semibold leading-tight md:text-6xl">
        {title}
      </h1>
      <p className="mt-6 text-lg text-white/80 md:text-xl">{description}</p>
      {index === total - 1 && (
        <Link href="/login" className="cta-button mt-12 inline-flex">
          I&apos;m ready to change
        </Link>
      )}
    </motion.div>
  );
};
