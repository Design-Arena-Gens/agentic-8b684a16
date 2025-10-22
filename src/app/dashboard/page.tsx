"use client";

import { useMemo, useState } from "react";
import { TabNavigation } from "@/components/TabNavigation";
import { StreakCard } from "@/components/StreakCard";
import { CommitmentsList } from "@/components/CommitmentsList";
import { ProgressChart } from "@/components/ProgressChart";
import { AccountabilityPanel } from "@/components/AccountabilityPanel";
import { NotificationList } from "@/components/NotificationList";
import { relapseMessage } from "@/lib/notifications";
import { useCommitStore } from "@/store/useCommitStore";
import { motion, AnimatePresence } from "framer-motion";

const tabs = [
  { id: "commitments", label: "Commitments" },
  { id: "stats", label: "Stats" },
  { id: "accountability", label: "Accountability" },
  { id: "notifications", label: "Notifications" }
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("commitments");
  const [relapseFlash, setRelapseFlash] = useState(false);
  const reportSlip = useCommitStore((state) => state.reportSlip);
  const winDay = useCommitStore((state) => state.winDay);
  const relapseCount = useCommitStore((state) => state.relapseCount);

  const relapseHeadline = useMemo(() => {
    if (!relapseFlash) return null;
    return {
      ...relapseMessage,
      relapseNumber: relapseCount
    };
  }, [relapseFlash, relapseCount]);

  const handleReportSlip = () => {
    setRelapseFlash(true);
    reportSlip();
    setTimeout(() => setRelapseFlash(false), 3000);
  };

  return (
    <div className="mx-auto min-h-screen max-w-6xl px-6 py-16">
      <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-white/40">
            Welcome back, Control Architect
          </p>
          <h1 className="text-4xl font-semibold text-white">Your dashboard of discipline.</h1>
          <p className="text-white/60">
            Track your streaks, hold yourself accountable, and let Commit call out every excuse.
          </p>
        </div>
        <TabNavigation tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <StreakCard
          onReportSlip={handleReportSlip}
          relapseAnimation={relapseFlash}
          onWinDay={winDay}
        />
        <div className="glass-panel p-6">
          <h2 className="text-xl font-semibold">Daily Intentions</h2>
          <ul className="mt-4 space-y-3 text-sm text-white/70">
            <li>Block the trigger: uninstall the app that drags you back for 48 hours.</li>
            <li>Replace the craving: 7 push-ups when the urge spikes, log it.</li>
            <li>Expose the habit: send your mentor a 10-second voice confession tonight.</li>
          </ul>
          <p className="mt-4 rounded-2xl bg-white/5 p-4 text-sm text-white/50">
            Optional automation: Enable Commit to lock high-risk apps during your craving window.
          </p>
        </div>
      </div>

      <AnimatePresence>
        {relapseHeadline && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-10 rounded-3xl border border-red-500/30 bg-red-500/10 p-6 text-center text-red-200"
          >
            <p className="text-sm uppercase tracking-[0.4em]">RELAPSE #{relapseHeadline.relapseNumber}</p>
            <h3 className="mt-3 text-2xl font-semibold">{relapseHeadline.title}</h3>
            <p className="mt-2 text-sm text-red-100/80">{relapseHeadline.message}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-12">
        {activeTab === "commitments" && <CommitmentsList />}
        {activeTab === "stats" && (
          <div className="tab-panel">
            <ProgressChart />
          </div>
        )}
        {activeTab === "accountability" && <AccountabilityPanel />}
        {activeTab === "notifications" && (
          <div className="tab-panel">
            <NotificationList />
          </div>
        )}
      </div>
    </div>
  );
}
