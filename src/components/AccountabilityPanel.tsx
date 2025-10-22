const mentors = [
  {
    name: "Riya S.",
    specialization: "Porn addiction recovery",
    availability: "Replies within 6 hrs",
    status: "Online"
  },
  {
    name: "Arjun P.",
    specialization: "Nicotine detox coach",
    availability: "Daily check-ins",
    status: "Offline"
  }
];

const partners = [
  {
    name: "Ankit",
    relation: "Best friend",
    lastUpdate: "2 hrs ago",
    nudge: "Sent a voice note"
  },
  {
    name: "Priya",
    relation: "Mentor",
    lastUpdate: "Yesterday",
    nudge: "Shared a reflection prompt"
  }
];

export const AccountabilityPanel = () => {
  return (
    <div className="space-y-6">
      <div className="tab-panel">
        <h3 className="text-lg font-semibold">Mentor Network</h3>
        <p className="text-sm text-white/60">
          Pair with a coach who has walked people through withdrawal, relapse, and routine reset.
        </p>
        <div className="mt-4 space-y-4">
          {mentors.map((mentor) => (
            <div key={mentor.name} className="flex items-center justify-between rounded-2xl bg-white/5 p-4">
              <div>
                <p className="text-white font-medium">{mentor.name}</p>
                <p className="text-sm text-white/60">{mentor.specialization}</p>
                <p className="text-xs text-white/40">{mentor.availability}</p>
              </div>
              <span className="rounded-full bg-emerald-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-300">
                {mentor.status}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="tab-panel">
        <h3 className="text-lg font-semibold">Accountability Partners</h3>
        <div className="mt-4 space-y-3">
          {partners.map((partner) => (
            <div key={partner.name} className="rounded-2xl bg-white/5 p-4">
              <p className="text-white font-medium">{partner.name}</p>
              <p className="text-sm text-white/60">{partner.relation}</p>
              <p className="text-xs text-white/40">
                Last update: {partner.lastUpdate} · {partner.nudge}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
