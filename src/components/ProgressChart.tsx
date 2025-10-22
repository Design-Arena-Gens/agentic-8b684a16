"use client";

import { useMemo } from "react";
import { useCommitStore } from "@/store/useCommitStore";

export const ProgressChart = () => {
  const progress = useCommitStore((state) => state.progress);

  const maxStreak = useMemo(
    () => progress.reduce((max, entry) => Math.max(max, entry.streak), 1),
    [progress]
  );

  return (
    <div className="w-full">
      <div className="flex items-end gap-4">
        {progress.map((entry) => (
          <div key={entry.date} className="flex-1">
            <div className="glass-panel flex h-40 items-end justify-center p-2">
              <div
                className={`w-4 rounded-full ${
                  entry.relapse ? "bg-red-500/80" : "bg-accent-orange"
                } transition-all`}
                style={{ height: `${(entry.streak / maxStreak) * 100 || 10}%` }}
                aria-label={`Streak ${entry.streak}`}
              />
            </div>
            <p className="mt-2 text-center text-sm text-white/60">{entry.date}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-3 md:grid-cols-3">
        <StatCard title="Current Streak" value={`${progress.at(-1)?.streak ?? 0} days`} />
        <StatCard title="Motivation Score" value={`${progress.at(-1)?.motivationScore ?? 60}%`} />
        <StatCard title="Relapses" value={`${progress.filter((p) => p.relapse).length}`} />
      </div>
    </div>
  );
};

const StatCard = ({ title, value }: { title: string; value: string }) => (
  <div className="glass-panel p-4 text-center">
    <p className="text-sm uppercase tracking-widest text-white/40">{title}</p>
    <p className="mt-2 text-2xl font-semibold">{value}</p>
  </div>
);
