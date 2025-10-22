"use client";

import { motion } from "framer-motion";
import { PropsWithChildren } from "react";

type VideoBackgroundProps = PropsWithChildren<{
  videoSrc?: string;
  overlayClassName?: string;
}>;

export const VideoBackground = ({
  videoSrc = "https://storage.googleapis.com/coverr-main/mp4/Mt_Baker.mp4",
  overlayClassName,
  children
}: VideoBackgroundProps) => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        playsInline
        autoPlay
        loop
        muted
        poster="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80"
      >
        <source src={videoSrc} type="video/mp4" />
      </video>
      <div
        className={`absolute inset-0 bg-gradient-to-br from-black/80 via-deep-purple/80 to-black/70 ${overlayClassName ?? ""}`}
      />
      <motion.div
        className="relative z-10 flex min-h-screen w-full items-center justify-center px-6 py-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {children}
      </motion.div>
    </div>
  );
};
