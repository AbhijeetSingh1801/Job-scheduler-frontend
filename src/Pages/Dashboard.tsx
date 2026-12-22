
import {
  BriefcaseBusiness,
  Clock,
  CircleCheck,
  CircleX,
} from "lucide-react";

import StatCard from "../components/StatCard";

export default function Dashboard() {
  return (
    <main className="p-8 flex-1">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">
          Dashboard
        </h2>
        <p className="text-zinc-400 mt-1">
          Monitor and manage your background jobs.
        </p>
      </div>

      <div className="grid grid-cols-4 gap-5">
        <StatCard title="Total Jobs" value="128" icon={BriefcaseBusiness} />
        <StatCard title="Pending" value="18" icon={Clock} />
        <StatCard title="Completed" value="102" icon={CircleCheck} />
        <StatCard title="Failed" value="8" icon={CircleX} />
      </div>

      <div className="mt-8 bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <h3 className="text-white font-semibold mb-2">
          Recent Activity
        </h3>
        <p className="text-sm text-zinc-500">
          Your recent job executions will appear here.
        </p>
      </div>
    </main>
  );
}
