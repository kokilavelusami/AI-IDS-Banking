import {
    Activity,
    ArrowDown,
    ArrowUp,
    BrainCircuit,
    Info,
    ShieldAlert,
} from "lucide-react";

const shapFeatures = [
    { name: "src_bytes", value: 0.82 },
    { name: "dst_bytes", value: 0.67 },
    { name: "duration", value: 0.51 },
    { name: "rate", value: 0.43 },
    { name: "src_pkts", value: 0.36 },
    { name: "dst_pkts", value: 0.28 },
    { name: "dst_load", value: 0.21 },
    { name: "sttl", value: -0.29 },
    { name: "dttl", value: -0.18 },
    { name: "swin", value: -0.12 },
];

export default function SHAP() {
    return (
        <div className="min-h-screen bg-[#07111f]">

            {/* Header */}
            <header className="border-b border-slate-800 bg-[#091525] px-8 py-6">
                <div className="flex items-center justify-between">

                    <div>
                        <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-cyan-400">
                            <BrainCircuit className="h-4 w-4" />
                            Explainable AI
                        </div>

                        <h1 className="text-2xl font-bold text-white">
                            SHAP Explanation
                        </h1>

                        <p className="mt-1 text-sm text-slate-500">
                            Understand how individual features influence the AI prediction
                        </p>
                    </div>

                    <div className="hidden rounded-lg border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 md:block">
                        <span className="text-xs font-medium text-cyan-300">
                            SHAP
                        </span>
                    </div>

                </div>
            </header>

            <main className="space-y-6 p-8">

                {/* Introduction */}
                <section className="rounded-xl border border-slate-800 bg-[#0b1929] p-6">

                    <div className="flex items-start gap-4">

                        <div className="rounded-xl bg-cyan-400/10 p-3">
                            <Info className="h-6 w-6 text-cyan-400" />
                        </div>

                        <div>
                            <h2 className="font-semibold text-white">
                                What is SHAP?
                            </h2>

                            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">
                                SHAP (SHapley Additive exPlanations) explains a machine
                                learning prediction by showing how each feature contributes
                                to the final decision. Positive values push the prediction
                                toward intrusion, while negative values push it away.
                            </p>
                        </div>

                    </div>

                </section>

                {/* Prediction summary */}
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
                        label="Threat Score"
                        value="87 / 100"
                        danger
                    />

                </section>

                {/* Main chart */}
                <section className="rounded-xl border border-slate-800 bg-[#0b1929] p-6">

                    <div className="mb-7 flex items-center justify-between">

                        <div>
                            <div className="flex items-center gap-2">
                                <Activity className="h-5 w-5 text-cyan-400" />

                                <h2 className="font-semibold text-white">
                                    SHAP Feature Contributions
                                </h2>
                            </div>

                            <p className="mt-1 text-xs text-slate-500">
                                Contribution of each feature to the current prediction
                            </p>
                        </div>

                        <div className="hidden items-center gap-4 text-[10px] uppercase tracking-wider sm:flex">
                            <span className="flex items-center gap-1.5 text-red-400">
                                <span className="h-2 w-2 rounded-full bg-red-400" />
                                Increases Risk
                            </span>

                            <span className="flex items-center gap-1.5 text-emerald-400">
                                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                                Decreases Risk
                            </span>
                        </div>

                    </div>

                    <div className="space-y-5">

                        {shapFeatures.map((item) => {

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
                                            className={`h-full rounded-full transition-all ${positive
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

                {/* Interpretation */}
                <section className="grid gap-6 lg:grid-cols-2">

                    <div className="rounded-xl border border-red-400/10 bg-[#0b1929] p-6">

                        <div className="flex items-center gap-3">

                            <div className="rounded-lg bg-red-400/10 p-2">
                                <ShieldAlert className="h-5 w-5 text-red-400" />
                            </div>

                            <div>
                                <h2 className="font-semibold text-white">
                                    Features Increasing Risk
                                </h2>

                                <p className="text-xs text-slate-600">
                                    Positive SHAP contribution
                                </p>
                            </div>

                        </div>

                        <div className="mt-5 space-y-3">

                            <FeatureReason
                                feature="src_bytes"
                                value="+0.82"
                                reason="High source traffic volume"
                            />

                            <FeatureReason
                                feature="dst_bytes"
                                value="+0.67"
                                reason="Unusual destination traffic"
                            />

                            <FeatureReason
                                feature="duration"
                                value="+0.51"
                                reason="Abnormally long connection"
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
                                    Features Reducing Risk
                                </h2>

                                <p className="text-xs text-slate-600">
                                    Negative SHAP contribution
                                </p>
                            </div>

                        </div>

                        <div className="mt-5 space-y-3">

                            <FeatureReason
                                feature="sttl"
                                value="-0.29"
                                reason="Normal source TTL pattern"
                                positive={false}
                            />

                            <FeatureReason
                                feature="dttl"
                                value="-0.18"
                                reason="Expected destination TTL"
                                positive={false}
                            />

                            <FeatureReason
                                feature="swin"
                                value="-0.12"
                                reason="Normal TCP window behavior"
                                positive={false}
                            />

                        </div>

                    </div>

                </section>

                {/* Bottom explanation */}
                <section className="rounded-xl border border-cyan-400/10 bg-cyan-400/5 p-6">

                    <div className="flex items-start gap-4">

                        <BrainCircuit className="mt-1 h-5 w-5 shrink-0 text-cyan-400" />

                        <div>

                            <h3 className="text-sm font-semibold text-white">
                                Interpretation
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-slate-400">
                                The SHAP analysis indicates that source bytes, destination
                                bytes, connection duration, and packet rate are the strongest
                                factors pushing the model toward an intrusion classification.
                                Although some features reduce the risk score, the overall
                                positive contribution results in a high-risk prediction.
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

function FeatureReason({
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