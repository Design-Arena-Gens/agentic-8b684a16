const subscribers = [
  {
    name: "Ishan",
    plan: "Total Control",
    habit: "Nicotine",
    streak: 21,
    mentor: "Riya",
    status: "Active"
  },
  {
    name: "Neha",
    plan: "Freedom Starter",
    habit: "Social Media",
    streak: 8,
    mentor: "Self-guided",
    status: "Trial"
  }
];

export const AdminInsights = () => (
  <div className="space-y-6">
    <div className="tab-panel">
      <h2 className="text-2xl font-semibold">Subscriptions Overview</h2>
      <p className="text-sm text-white/60">
        Monitor active users, streak health, and mentor workload from the control center.
      </p>
      <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
        <table className="min-w-full border-separate border-spacing-y-2 bg-white/5 text-sm">
          <thead className="text-white/50">
            <tr>
              <th className="px-4 py-3 text-left">User</th>
              <th className="px-4 py-3 text-left">Plan</th>
              <th className="px-4 py-3 text-left">Habit</th>
              <th className="px-4 py-3 text-left">Streak</th>
              <th className="px-4 py-3 text-left">Mentor</th>
              <th className="px-4 py-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {subscribers.map((subscriber) => (
              <tr key={subscriber.name} className="rounded-2xl bg-white/5 text-white/80">
                <td className="px-4 py-3 font-medium text-white">{subscriber.name}</td>
                <td className="px-4 py-3">{subscriber.plan}</td>
                <td className="px-4 py-3">{subscriber.habit}</td>
                <td className="px-4 py-3">{subscriber.streak} days</td>
                <td className="px-4 py-3">{subscriber.mentor}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest ${
                      subscriber.status === "Active"
                        ? "bg-emerald-500/10 text-emerald-300"
                        : "bg-yellow-500/10 text-yellow-200"
                    }`}
                  >
                    {subscriber.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);
