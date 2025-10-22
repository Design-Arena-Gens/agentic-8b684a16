"use client";

import { useCommitStore } from "@/store/useCommitStore";
import { motion } from "framer-motion";

type StreakCardProps = {
  onReportSlip: () => void;
  onWinDay: () => void;
  relapseAnimation: boolean;
};

export const StreakCard = ({ onReportSlip, onWinDay, relapseAnimation }: StreakCardProps) => {
  const streak = useCommitStore((state) => state.streakCount);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`glass-panel relative overflow-hidden ${
        relapseAnimation ? "ring-2 ring-red-500/80" : ""
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-accent-orange/10 via-transparent to-transparent" />
      <div className="relative flex flex-col gap-4 p-6">
        <p className="text-sm uppercase tracking-widest text-white/50">Today&apos;s Focus</p>
        <h2 className="font-heading text-3xl font-semibold">Day {streak || 0} – You&apos;re winning.</h2>
        <p className="text-white/70">
          Stack victories today. If you slip, report it immediately—clarity is where freedom grows.
        </p>
        <div className="mt-4 grid gap-2 md:grid-cols-2">
          <button
            onClick={onReportSlip}
            className="inline-flex items-center justify-center rounded-full border border-red-500/50 bg-red-500/10 px-4 py-3 text-sm font-semibold uppercase tracking-widest text-red-300 transition hover:bg-red-500/20"
          >
            Report Slip
          </button>
          <button
            onClick={onWinDay}
            className="inline-flex items-center justify-center rounded-full border border-emerald-500/50 bg-emerald-500/10 px-4 py-3 text-sm font-semibold uppercase tracking-widest text-emerald-300 transition hover:bg-emerald-500/20"
          >
            I Won Today
          </button>
        </div>
      </div>
    </motion.div>
  );
};
