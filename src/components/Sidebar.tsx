
import {
  LayoutDashboard,
  BriefcaseBusiness,
  CalendarClock,
  History,
  Settings,
  Zap,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const navigation = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Jobs", path: "/jobs", icon: BriefcaseBusiness },
  { name: "Schedules", path: "/schedules", icon: CalendarClock },
  { name: "Execution History", path: "/history", icon: History },
];

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-zinc-950 border-r border-zinc-800 p-5 shrink-0">
      <div className="flex items-center gap-3 mb-12">
        <div className="bg-violet-600 p-2 rounded-lg">
          <Zap size={22} />
        </div>
        <h1 className="text-xl font-bold text-white">
          JobScheduler
        </h1>
      </div>

      <p className="text-xs uppercase text-zinc-500 mb-4">
        Workspace
      </p>

      <nav className="space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-lg text-sm transition-colors ${
                  isActive
                    ? "bg-violet-600/15 text-violet-400"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                }`
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-12">
        <p className="text-xs uppercase text-zinc-500 mb-4">
          System
        </p>

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg text-sm ${
              isActive
                ? "bg-violet-600/15 text-violet-400"
                : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
            }`
          }
        >
          <Settings size={19} />
          Settings
        </NavLink>
      </div>
    </aside>
  );
}
