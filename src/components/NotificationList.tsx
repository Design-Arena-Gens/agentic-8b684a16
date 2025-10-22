"use client";

import { useState } from "react";
import { defaultSchedules, simulateNotificationSend } from "@/lib/notifications";

export const NotificationList = () => {
  const [status, setStatus] = useState<string | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleSend = async (scheduleId: string) => {
    setLoadingId(scheduleId);
    const message = await simulateNotificationSend(scheduleId);
    setStatus(message);
    setLoadingId(null);
  };

  return (
    <div className="space-y-4">
      {defaultSchedules.map((schedule) => (
        <div key={schedule.id} className="glass-panel flex items-center justify-between p-4">
          <div>
            <p className="text-sm uppercase tracking-widest text-white/40">
              {schedule.timeOfDay.toUpperCase()} · {schedule.tone.toUpperCase()}
            </p>
            <h3 className="mt-1 text-lg font-semibold">{schedule.title}</h3>
            <p className="text-sm text-white/60">{schedule.message}</p>
          </div>
          <button
            onClick={() => handleSend(schedule.id)}
            disabled={loadingId === schedule.id}
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loadingId === schedule.id ? "Scheduling..." : "Send Test"}
          </button>
        </div>
      ))}
      {status && <p className="text-sm text-emerald-300">{status}</p>}
    </div>
  );
};
