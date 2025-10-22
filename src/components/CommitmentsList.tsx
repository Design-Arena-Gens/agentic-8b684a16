import { useCommitStore } from "@/store/useCommitStore";

export const CommitmentsList = () => {
  const addictionEntry = useCommitStore((state) => state.addictionEntry);
  const relapseCount = useCommitStore((state) => state.relapseCount);
  const longestStreak = useCommitStore((state) => state.longestStreak);

  if (!addictionEntry) {
    return (
      <div className="tab-panel text-white/70">
        <p>Complete the psychological survey to crystallize your commitment.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="tab-panel">
        <p className="text-sm uppercase tracking-widest text-white/40">Primary Habit</p>
        <h3 className="mt-2 text-2xl font-semibold text-white">{addictionEntry.habit}</h3>
        <dl className="mt-4 grid gap-4 md:grid-cols-2">
          <DescriptionItem label="Carried since" value={addictionEntry.since} />
          <DescriptionItem label="Relapse attempts" value={addictionEntry.attempts} />
          <DescriptionItem
            label="Frustration after use"
            value={addictionEntry.frustration}
          />
          <DescriptionItem label="Worst-case future" value={addictionEntry.futureBreak} />
        </dl>
        <div className="mt-6 flex flex-wrap gap-4 text-sm text-white/70">
          <span className="rounded-full bg-white/10 px-4 py-2">
            Longest streak: {longestStreak} days
          </span>
          <span className="rounded-full bg-white/10 px-4 py-2">Relapses logged: {relapseCount}</span>
        </div>
      </div>
      <div className="tab-panel">
        <p className="text-sm text-white/60">
          Accountability exercise: Record a 30-second voice note to your future self tonight. Tell
          them what breaks if you stay stuck.
        </p>
      </div>
    </div>
  );
};

const DescriptionItem = ({ label, value }: { label: string; value: string }) => (
  <div>
    <p className="text-xs uppercase tracking-[0.4em] text-white/40">{label}</p>
    <p className="mt-1 text-sm text-white/80">{value}</p>
  </div>
);
