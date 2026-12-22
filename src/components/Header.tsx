
import { Bell, CircleUserRound } from "lucide-react";

export default function Header() {
  return (
    <header className="h-16 border-b border-zinc-800 flex items-center justify-between px-8">
      <p className="text-sm text-zinc-400">
        Job Orchestration Platform
      </p>

      <div className="flex items-center gap-5 text-zinc-400">
        <Bell size={19} />
        <CircleUserRound size={22} />
      </div>
    </header>
  );
}
