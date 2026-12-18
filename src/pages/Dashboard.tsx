
import { useEffect, useState } from "react";
import {
    Activity,
    ShieldCheck,
    ShieldAlert,
    Database,
    BrainCircuit,
    ArrowUpRight,
    Network,
    List,
    CheckCircle2,
    AlertCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const API = "http://127.0.0.1:8000";

interface DatasetSummary {
    dataset: string;
    total_records: number;
    normal_records: number;
    intrusion_records: number;
    valid_records: number;
    invalid_records: number;
    feature_count: number;
    model: string;
    explainability: string[];
}

export default function Dashboard() {
    const navigate = useNavigate();

    const [summary, setSummary] = useState<DatasetSummary | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchSummary = async () => {
            try {
                const response = await fetch(`${API}/dataset/summary`);

                if (!response.ok) {
                    throw new Error("Unable to load dataset information.");
                }

                const data: DatasetSummary = await response.json();
                setSummary(data);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Unable to connect to backend."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchSummary();
    }, []);

    const formatNumber = (value: number) =>
        value.toLocaleString("en-IN");

    return (
        <div className="min-h-screen bg-[#07111f]">

            {/* HEADER */}
            <header className="border-b border-slate-800 bg-[#091525] px-8 py-7">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
                            <Activity className="h-4 w-4" />
                            Security Dashboard
                        </div>

                        <h1 className="text-2xl font-bold text-white">
                            AI Intrusion Detection
                        </h1>

                        <p className="mt-2 text-sm text-slate-400">
                            Network traffic classification and explainable AI analysis
                        </p>
                    </div>

                    <div className="flex items-center gap-2 rounded-lg border border-emerald-400/20 bg-emerald-400/5 px-4 py-2">
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        <span className="text-xs font-semibold text-emerald-400">
                            MODEL READY
                        </span>
                    </div>
                </div>
            </header>

            <main className="space-y-7 p-8">

                {/* DATASET INFORMATION */}
                <section>
                    <div className="mb-4">
                        <h2 className="text-lg font-semibold text-white">
                            Dataset Overview
                        </h2>
                        <p className="mt-1 text-xs text-slate-500">
                            {summary?.dataset || "CIC-IDS-2017"} · Actual dataset statistics
                        </p>
                    </div>

                    {loading ? (
                        <div className="rounded-xl border border-slate-800 bg-[#0b1929] p-8 text-center text-sm text-slate-400">
                            Loading dataset information...
                        </div>
                    ) : error ? (
                        <div className="flex items-center gap-3 rounded-xl border border-red-400/20 bg-red-400/5 p-5 text-sm text-red-400">
                            <AlertCircle className="h-5 w-5 shrink-0" />
                            {error}
                        </div>
                    ) : summary ? (
                        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

                            <StatCard
                                icon={<Database className="h-5 w-5 text-cyan-400" />}
                                title="Total Records"
                                value={formatNumber(summary.total_records)}
                                color="cyan"
                            />

                            <StatCard
                                icon={<ShieldCheck className="h-5 w-5 text-emerald-400" />}
                                title="Normal Records"
                                value={formatNumber(summary.normal_records)}
                                color="green"
                            />

                            <StatCard
                                icon={<ShieldAlert className="h-5 w-5 text-red-400" />}
                                title="Intrusion Records"
                                value={formatNumber(summary.intrusion_records)}
                                color="red"
                            />

                            <StatCard
                                icon={<CheckCircle2 className="h-5 w-5 text-violet-400" />}
                                title="Valid Records"
                                value={formatNumber(summary.valid_records)}
                                color="violet"
                            />

                        </div>
                    ) : null}
                </section>

                {/* MODEL INFORMATION */}
                <section className="rounded-xl border border-slate-800 bg-[#0b1929] p-6">

                    <div className="mb-5">
                        <h2 className="text-lg font-semibold text-white">
                            Detection Framework
                        </h2>
                        <p className="mt-1 text-xs text-slate-500">
                            Classification model and explanation methods
                        </p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">

                        <FrameworkCard
                            icon={<BrainCircuit className="h-5 w-5 text-cyan-400" />}
                            title="Random Forest"
                            description="Network intrusion classification"
                        />

                        <FrameworkCard
                            icon={<Activity className="h-5 w-5 text-violet-400" />}
                            title="SHAP"
                            description="Feature contribution explanation"
                        />

                        <FrameworkCard
                            icon={<ShieldCheck className="h-5 w-5 text-emerald-400" />}
                            title="LIME"
                            description="Individual network explanation"
                        />

                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-slate-800 pt-4 text-xs text-slate-400">
                        <span>
                            Features: <strong className="text-white">{summary?.feature_count ?? "--"}</strong>
                        </span>
                        <span>
                            Valid records: <strong className="text-white">{summary ? formatNumber(summary.valid_records) : "--"}</strong>
                        </span>
                        <span>
                            Invalid records: <strong className="text-white">{summary ? formatNumber(summary.invalid_records) : "--"}</strong>
                        </span>
                    </div>
                </section>

                {/* QUICK ACTIONS */}
                <section>
                    <div className="mb-4">
                        <h2 className="text-lg font-semibold text-white">
                            Get Started
                        </h2>
                        <p className="mt-1 text-xs text-slate-500">
                            Select a network record to begin analysis
                        </p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">

                        <button
                            onClick={() => navigate("/detection")}
                            className="group flex items-center justify-between rounded-xl border border-cyan-400/20 bg-gradient-to-r from-cyan-500/10 to-[#0b1929] p-6 text-left transition hover:border-cyan-400/50 hover:bg-cyan-400/10"
                        >
                            <div className="flex items-center gap-4">
                                <div className="rounded-xl bg-cyan-400/10 p-3">
                                    <Network className="h-6 w-6 text-cyan-400" />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-white">
                                        Intrusion Detection
                                    </h3>
                                    <p className="mt-1 text-xs text-slate-400">
                                        Predict and explain a selected network
                                    </p>
                                </div>
                            </div>

                            <ArrowUpRight className="h-5 w-5 text-cyan-400 transition group-hover:-translate-y-1 group-hover:translate-x-1" />
                        </button>

                        <button
                            onClick={() => navigate("/network-batch")}
                            className="group flex items-center justify-between rounded-xl border border-violet-400/20 bg-gradient-to-r from-violet-500/10 to-[#0b1929] p-6 text-left transition hover:border-violet-400/50 hover:bg-violet-400/10"
                        >
                            <div className="flex items-center gap-4">
                                <div className="rounded-xl bg-violet-400/10 p-3">
                                    <List className="h-6 w-6 text-violet-400" />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-white">
                                        Network Batch
                                    </h3>
                                    <p className="mt-1 text-xs text-slate-400">
                                        Browse and select individual network records
                                    </p>
                                </div>
                            </div>

                            <ArrowUpRight className="h-5 w-5 text-violet-400 transition group-hover:-translate-y-1 group-hover:translate-x-1" />
                        </button>

                    </div>
                </section>

                <p className="text-center text-[11px] text-slate-600">
                    AI-IDS · CIC-IDS-2017 Dataset Analysis
                </p>

            </main>
        </div>
    );
}


function StatCard({
    icon,
    title,
    value,
    color,
}: {
    icon: React.ReactNode;
    title: string;
    value: string;
    color: string;
}) {
    const colors: Record<string, string> = {
        cyan: "border-cyan-400/20",
        green: "border-emerald-400/20",
        red: "border-red-400/20",
        violet: "border-violet-400/20",
    };

    return (
        <div className={`rounded-xl border ${colors[color]} bg-[#0b1929] p-5 transition hover:-translate-y-1 hover:bg-[#102238]`}>
            <div className="mb-4 flex items-center justify-between">
                <p className="text-xs font-medium text-slate-400">
                    {title}
                </p>
                {icon}
            </div>

            <p className="text-2xl font-bold tracking-tight text-white">
                {value}
            </p>
        </div>
    );
}


function FrameworkCard({
    icon,
    title,
    description,
}: {
    icon: React.ReactNode;
    title: string;
    description: string;
}) {
    return (
        <div className="flex items-center gap-4 rounded-lg border border-slate-800 bg-[#07111f] p-4">
            <div className="rounded-lg bg-slate-800/60 p-3">
                {icon}
            </div>

            <div>
                <h3 className="text-sm font-semibold text-white">
                    {title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                    {description}
                </p>
            </div>
        </div>
    );
}
