
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
}

export default function StatCard({
  title,
  value,
  icon: Icon,
}: StatCardProps) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
      <div className="flex justify-between items-center">
        <p className="text-sm text-zinc-400">{title}</p>
        <Icon size={20} className="text-violet-400" />
      </div>

      <p className="text-3xl font-bold text-white mt-4">
        {value}
      </p>
    </div>
  );
}
