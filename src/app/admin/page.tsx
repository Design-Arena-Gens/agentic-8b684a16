import { AdminInsights } from "@/components/AdminInsights";

export default function AdminPage() {
  return (
    <div className="mx-auto min-h-screen max-w-5xl px-6 py-16">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.4em] text-white/40">Commit / Admin</p>
        <h1 className="text-4xl font-semibold text-white">Control Center</h1>
        <p className="text-white/60">
          Observe subscription momentum, track relapse density, and activate mentor reinforcements.
        </p>
      </div>
      <div className="mt-10">
        <AdminInsights />
      </div>
    </div>
  );
}
