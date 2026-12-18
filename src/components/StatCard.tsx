interface StatCardProps {
    title: string;
    value: string;
    change: string;
    description: string;
}

export default function StatCard({
    title,
    value,
    change,
    description,
}: StatCardProps) {
    return (
        <div className="rounded-xl border border-slate-800 bg-[#0b1929] p-5 transition hover:border-slate-700">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                {title}
            </p>

            <div className="mt-3 flex items-end justify-between gap-3">
                <p className="text-2xl font-bold text-white">
                    {value}
                </p>

                <span className="rounded-md bg-emerald-400/10 px-2 py-1 text-xs font-semibold text-emerald-400">
                    {change}
                </span>
            </div>

            <p className="mt-2 text-xs text-slate-600">
                {description}
            </p>
        </div>
    );
}