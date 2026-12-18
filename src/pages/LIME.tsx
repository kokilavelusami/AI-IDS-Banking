import {
    Activity,
    ArrowDown,
    ArrowUp,
    BrainCircuit,
    Info,
    ShieldAlert,
} from "lucide-react";

const limeFeatures = [
    { name: "src_bytes", value: 0.76 },
    { name: "rate", value: 0.61 },
    { name: "dst_bytes", value: 0.54 },
    { name: "duration", value: 0.42 },
    { name: "src_pkts", value: 0.31 },
    { name: "dst_load", value: 0.24 },
    { name: "sttl", value: -0.22 },
    { name: "dttl", value: -0.16 },
    { name: "swin", value: -0.11 },
];

export default function LIME() {
    return (
        <div className="min-h-screen bg-[#07111f]">

            {/* Header */}
            <header className="border-b border-slate-800 bg-[#091525] px-8 py-6">
                <div className="flex items-center justify-between">

                    <div>
                        <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-violet-400">
                            <BrainCircuit className="h-4 w-4" />
                            Explainable AI
                        </div>

                        <h1 className="text-2xl font-bold text-white">
                            LIME Explanation
                        </h1>

                        <p className="mt-1 text-sm text-slate-500">
                            Understand the local factors influencing this AI prediction
                        </p>
                    </div>

                    <div className="hidden rounded-lg border border-violet-400/20 bg-violet-400/5 px-4 py-2 md:block">
                        <span className="text-xs font-medium text-violet-300">
                            LIME
                        </span>
                    </div>

                </div>
            </header>

            <main className="space-y-6 p-8">

                {/* What is LIME */}
                <section className="rounded-xl border border-slate-800 bg-[#0b1929] p-6">

                    <div className="flex items-start gap-4">

                        <div className="rounded-xl bg-violet-400/10 p-3">
                            <Info className="h-6 w-6 text-violet-400" />
                        </div>

                        <div>
                            <h2 className="font-semibold text-white">
                                What is LIME?
                            </h2>

                            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">
                                LIME (Local Interpretable Model-agnostic Explanations)
                                explains an individual prediction by creating a simple
                                interpretable approximation around that specific data point.
                                It helps identify which features influenced the local
                                prediction.
                            </p>
                        </div>

                    </div>

                </section>

                {/* Summary */}
                <section className="grid gap-6 md:grid-cols-3">

                    <SummaryCard
                        label="Model"
                        value="Random Forest"
                    />

                    <SummaryCard
                        label="Prediction"
                        value="INTRUSION"
                        danger
                    />

                    <SummaryCard
                        label="Local Confidence"
                        value="91.4%"
                    />

                </section>

                {/* LIME Contributions */}
                <section className="rounded-xl border border-slate-800 bg-[#0b1929] p-6">

                    <div className="mb-7 flex items-center justify-between">

                        <div>
                            <div className="flex items-center gap-2">
                                <Activity className="h-5 w-5 text-violet-400" />

                                <h2 className="font-semibold text-white">
                                    Local Feature Contributions
                                </h2>
                            </div>

                            <p className="mt-1 text-xs text-slate-500">
                                Feature weights generated for this individual network flow
                            </p>
                        </div>

                        <div className="hidden items-center gap-4 text-[10px] uppercase tracking-wider sm:flex">

                            <span className="flex items-center gap-1.5 text-red-400">
                                <span className="h-2 w-2 rounded-full bg-red-400" />
                                Supports Intrusion
                            </span>

                            <span className="flex items-center gap-1.5 text-emerald-400">
                                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                                Opposes Intrusion
                            </span>

                        </div>

                    </div>

                    <div className="space-y-5">

                        {limeFeatures.map((item) => {

                            const positive = item.value > 0;
                            const width = Math.abs(item.value) * 100;

                            return (
                                <div key={item.name}>

                                    <div className="mb-2 flex items-center justify-between">

                                        <span className="font-mono text-xs text-slate-300">
                                            {item.name}
                                        </span>

                                        <div className="flex items-center gap-2">

                                            {positive ? (
                                                <ArrowUp className="h-3.5 w-3.5 text-red-400" />
                                            ) : (
                                                <ArrowDown className="h-3.5 w-3.5 text-emerald-400" />
                                            )}

                                            <span
                                                className={`font-mono text-xs font-semibold ${positive
                                                    ? "text-red-400"
                                                    : "text-emerald-400"
                                                    }`}
                                            >
                                                {positive ? "+" : ""}
                                                {item.value.toFixed(2)}
                                            </span>

                                        </div>

                                    </div>

                                    <div className="h-3 overflow-hidden rounded-full bg-slate-800">

                                        <div
                                            className={`h-full rounded-full ${positive
                                                ? "bg-red-400"
                                                : "bg-emerald-400"
                                                }`}
                                            style={{ width: `${width}%` }}
                                        />

                                    </div>

                                </div>
                            );
                        })}

                    </div>

                </section>

                {/* Local interpretation */}
                <section className="grid gap-6 lg:grid-cols-2">

                    <div className="rounded-xl border border-red-400/10 bg-[#0b1929] p-6">

                        <div className="flex items-center gap-3">

                            <div className="rounded-lg bg-red-400/10 p-2">
                                <ShieldAlert className="h-5 w-5 text-red-400" />
                            </div>

                            <div>
                                <h2 className="font-semibold text-white">
                                    Factors Supporting Intrusion
                                </h2>

                                <p className="text-xs text-slate-600">
                                    Positive local weights
                                </p>
                            </div>

                        </div>

                        <div className="mt-5 space-y-3">

                            <Reason
                                feature="src_bytes"
                                value="+0.76"
                                reason="High source traffic volume"
                            />

                            <Reason
                                feature="rate"
                                value="+0.61"
                                reason="Elevated packet transmission rate"
                            />

                            <Reason
                                feature="dst_bytes"
                                value="+0.54"
                                reason="Unusual destination traffic"
                            />

                        </div>

                    </div>

                    <div className="rounded-xl border border-emerald-400/10 bg-[#0b1929] p-6">

                        <div className="flex items-center gap-3">

                            <div className="rounded-lg bg-emerald-400/10 p-2">
                                <ArrowDown className="h-5 w-5 text-emerald-400" />
                            </div>

                            <div>
                                <h2 className="font-semibold text-white">
                                    Factors Opposing Intrusion
                                </h2>

                                <p className="text-xs text-slate-600">
                                    Negative local weights
                                </p>
                            </div>

                        </div>

                        <div className="mt-5 space-y-3">

                            <Reason
                                feature="sttl"
                                value="-0.22"
                                reason="Normal source TTL pattern"
                                positive={false}
                            />

                            <Reason
                                feature="dttl"
                                value="-0.16"
                                reason="Expected destination TTL"
                                positive={false}
                            />

                            <Reason
                                feature="swin"
                                value="-0.11"
                                reason="Normal TCP window behavior"
                                positive={false}
                            />

                        </div>

                    </div>

                </section>

                {/* Interpretation */}
                <section className="rounded-xl border border-violet-400/10 bg-violet-400/5 p-6">

                    <div className="flex items-start gap-4">

                        <BrainCircuit className="mt-1 h-5 w-5 shrink-0 text-violet-400" />

                        <div>

                            <h3 className="text-sm font-semibold text-white">
                                Local Interpretation
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-slate-400">
                                LIME shows that source bytes, packet rate, destination
                                bytes, and connection duration are the strongest local
                                factors supporting the intrusion classification. The
                                explanation is specific to this network flow and provides
                                a human-readable view of the model's decision.
                            </p>

                        </div>

                    </div>

                </section>

            </main>
        </div>
    );
}

function SummaryCard({
    label,
    value,
    danger = false,
}: {
    label: string;
    value: string;
    danger?: boolean;
}) {
    return (
        <div className="rounded-xl border border-slate-800 bg-[#0b1929] p-5">

            <p className="text-[10px] uppercase tracking-wider text-slate-600">
                {label}
            </p>

            <p
                className={`mt-3 text-xl font-bold ${danger ? "text-red-400" : "text-white"
                    }`}
            >
                {value}
            </p>

        </div>
    );
}

function Reason({
    feature,
    value,
    reason,
    positive = true,
}: {
    feature: string;
    value: string;
    reason: string;
    positive?: boolean;
}) {
    return (
        <div className="flex items-center justify-between gap-4 rounded-lg border border-slate-800 bg-[#07111f] p-4">

            <div>
                <p className="font-mono text-xs text-slate-300">
                    {feature}
                </p>

                <p className="mt-1 text-xs text-slate-600">
                    {reason}
                </p>
            </div>

            <span
                className={`font-mono text-xs font-semibold ${positive
                    ? "text-red-400"
                    : "text-emerald-400"
                    }`}
            >
                {value}
            </span>

        </div>
    );
}