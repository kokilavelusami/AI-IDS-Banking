
import {
    LayoutDashboard,
    Network,
    Database,
    ShieldCheck,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const navigation = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Intrusion Detection", path: "/detection", icon: Network },
    { name: "Network Batch", path: "/network-batch", icon: Database },
];

export default function Sidebar() {
    return (
        <aside className="fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-slate-800 bg-[#091525]">
            <div className="border-b border-slate-800 px-6 py-6">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 ring-1 ring-cyan-400/20">
                        <ShieldCheck className="h-6 w-6 text-cyan-400" />
                    </div>
                    <div>
                        <h1 className="text-sm font-bold tracking-wide text-white">
                            AI-IDS
                        </h1>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">
                            Banking Security
                        </p>
                    </div>
                </div>
            </div>

            <nav className="flex-1 space-y-1 px-3 py-5">
                <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-600">
                    Security Console
                </p>

                {navigation.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === "/"}
                            className={({ isActive }) =>
                                `group flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-all ${isActive
                                    ? "bg-cyan-400/10 text-cyan-300 ring-1 ring-cyan-400/20"
                                    : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
                                }`
                            }
                        >
                            <Icon className="h-4 w-4 shrink-0" />
                            <span>{item.name}</span>
                        </NavLink>
                    );
                })}
            </nav>

            <div className="border-t border-slate-800 p-4">
                <div className="rounded-xl border border-slate-800 bg-[#07111f] p-3">
                    <div className="mb-2 flex items-center gap-2">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                        <span className="text-xs font-medium text-slate-300">
                            System Online
                        </span>
                    </div>
                    <p className="text-[10px] leading-relaxed text-slate-600">
                        AI intrusion monitoring console
                    </p>
                </div>
            </div>
        </aside>
    );
}
