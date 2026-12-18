import {
    Activity,
    BarChart3,
    CheckCircle2,
    Target,
    TrendingUp,
} from "lucide-react";

const metrics = [
    {
        title: "Accuracy",
        value: "93.32%",
        description: "Overall classification accuracy",
        icon: Target,
    },
    {
        title: "Precision",
        value: "92.84%",
        description: "Correct intrusion predictions",
        icon: CheckCircle2,
    },
    {
        title: "Recall",
        value: "89.36%",
        description: "Intrusions correctly detected",
        icon: TrendingUp,
    },
    {
        title: "F1-Score",
        value: "91.07%",
        description: "Balanced precision and recall",
        icon: Activity,
    },
];

export default function Evaluation() {
    return (
        <div className="min-h-screen bg-[#07111f]">
            {/* HEADER */}
            <header className="border-b border-slate-800 bg-[#091525] px-8 py-6">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 ring-1 ring-cyan-400/20">
                        <BarChart3 className="h-5 w-5 text-cyan-400" />
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold text-white">
                            Model Evaluation
                        </h1>

                        <p className="mt-1 text-sm text-slate-500">
                            Performance evaluation of the Random Forest intrusion
                            detection model
                        </p>
                    </div>
                </div>
            </header>

            {/* CONTENT */}
            <main className="space-y-6 p-8">

                {/* MODEL INFORMATION */}
                <section className="rounded-xl border border-slate-800 bg-[#0b1929] p-6">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-400">
                                Classification Model
                            </p>

                            <h2 className="mt-2 text-xl font-semibold text-white">
                                Random Forest
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Binary classification of network traffic into
                                normal and intrusion classes
                            </p>
                        </div>

                        <div className="rounded-lg border border-amber-400/20 bg-amber-400/5 px-4 py-3">
                            <p className="text-[10px] uppercase tracking-wider text-slate-500">
                                Current Data
                            </p>

                            <p className="mt-1 text-sm font-semibold text-amber-300">
                                Sample Evaluation
                            </p>
                        </div>
                    </div>
                </section>

                {/* METRICS */}
                <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {metrics.map((metric) => {
                        const Icon = metric.icon;

                        return (
                            <div
                                key={metric.title}
                                className="rounded-xl border border-slate-800 bg-[#0b1929] p-5"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="rounded-lg bg-cyan-400/10 p-2.5">
                                        <Icon className="h-5 w-5 text-cyan-400" />
                                    </div>

                                    <span className="text-[10px] font-medium uppercase tracking-wider text-slate-600">
                                        Metric
                                    </span>
                                </div>

                                <p className="mt-5 text-xs font-medium uppercase tracking-wider text-slate-500">
                                    {metric.title}
                                </p>

                                <p className="mt-1 text-3xl font-bold text-white">
                                    {metric.value}
                                </p>

                                <p className="mt-2 text-xs text-slate-500">
                                    {metric.description}
                                </p>
                            </div>
                        );
                    })}
                </section>

                {/* CONFUSION MATRIX + PERFORMANCE */}
                <section className="grid gap-6 lg:grid-cols-2">

                    {/* CONFUSION MATRIX */}
                    <div className="rounded-xl border border-slate-800 bg-[#0b1929] p-6">
                        <div className="mb-6">
                            <h2 className="font-semibold text-white">
                                Confusion Matrix
                            </h2>

                            <p className="mt-1 text-xs text-slate-500">
                                Actual class compared with predicted class
                            </p>
                        </div>

                        <div className="mx-auto max-w-md">
                            <div className="grid grid-cols-3 gap-2 text-center">

                                <div />

                                <div className="rounded-lg bg-cyan-400/10 px-3 py-3 text-xs font-semibold text-cyan-300">
                                    Predicted Normal
                                </div>

                                <div className="rounded-lg bg-red-400/10 px-3 py-3 text-xs font-semibold text-red-300">
                                    Predicted Intrusion
                                </div>

                                <div className="flex items-center justify-center rounded-lg bg-slate-800/50 p-3 text-xs font-semibold text-slate-400">
                                    Actual Normal
                                </div>

                                <div className="flex h-24 items-center justify-center rounded-lg border border-emerald-400/20 bg-emerald-400/10">
                                    <div>
                                        <p className="text-2xl font-bold text-emerald-400">
                                            74,572
                                        </p>
                                        <p className="mt-1 text-[10px] text-slate-500">
                                            True Negative
                                        </p>
                                    </div>
                                </div>

                                <div className="flex h-24 items-center justify-center rounded-lg border border-amber-400/20 bg-amber-400/10">
                                    <div>
                                        <p className="text-2xl font-bold text-amber-400">
                                            4,009
                                        </p>
                                        <p className="mt-1 text-[10px] text-slate-500">
                                            False Positive
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-center rounded-lg bg-slate-800/50 p-3 text-xs font-semibold text-slate-400">
                                    Actual Intrusion
                                </div>

                                <div className="flex h-24 items-center justify-center rounded-lg border border-amber-400/20 bg-amber-400/10">
                                    <div>
                                        <p className="text-2xl font-bold text-amber-400">
                                            3,330
                                        </p>
                                        <p className="mt-1 text-[10px] text-slate-500">
                                            False Negative
                                        </p>
                                    </div>
                                </div>

                                <div className="flex h-24 items-center justify-center rounded-lg border border-emerald-400/20 bg-emerald-400/10">
                                    <div>
                                        <p className="text-2xl font-bold text-emerald-400">
                                            27,954
                                        </p>
                                        <p className="mt-1 text-[10px] text-slate-500">
                                            True Positive
                                        </p>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>

                    {/* PERFORMANCE SUMMARY */}
                    <div className="rounded-xl border border-slate-800 bg-[#0b1929] p-6">
                        <h2 className="font-semibold text-white">
                            Performance Summary
                        </h2>

                        <p className="mt-1 text-xs text-slate-500">
                            Key evaluation measures
                        </p>

                        <div className="mt-6 space-y-5">

                            <PerformanceBar
                                label="Accuracy"
                                value={93.32}
                            />

                            <PerformanceBar
                                label="Precision"
                                value={92.84}
                            />

                            <PerformanceBar
                                label="Recall"
                                value={89.36}
                            />

                            <PerformanceBar
                                label="F1-Score"
                                value={91.07}
                            />

                        </div>

                        <div className="mt-7 rounded-lg border border-slate-800 bg-[#07111f] p-4">
                            <p className="text-xs leading-relaxed text-slate-500">
                                These metrics describe how well the Random Forest
                                classifier distinguishes normal network traffic
                                from intrusion traffic.
                            </p>
                        </div>
                    </div>
                </section>

                {/* MODEL DETAILS */}
                <section className="grid gap-4 md:grid-cols-3">

                    <InfoCard
                        title="Model"
                        value="Random Forest"
                        description="Primary intrusion classification algorithm"
                    />

                    <InfoCard
                        title="Input Features"
                        value="12"
                        description="Network traffic features used for prediction"
                    />

                    <InfoCard
                        title="Classes"
                        value="2"
                        description="Normal traffic and intrusion traffic"
                    />

                </section>

                {/* NOTE */}
                <section className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-4">
                    <p className="text-xs leading-relaxed text-amber-200/80">
                        <span className="font-semibold text-amber-300">
                            Note:
                        </span>{" "}
                        The values currently displayed are sample evaluation
                        results for the frontend. After the Random Forest model
                        is trained, these values will be replaced with the
                        actual evaluation results from the backend.
                    </p>
                </section>

            </main>
        </div>
    );
}

function PerformanceBar({
    label,
    value,
}: {
    label: string;
    value: number;
}) {
    return (
        <div>
            <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-300">
                    {label}
                </span>

                <span className="text-xs font-semibold text-cyan-300">
                    {value.toFixed(2)}%
                </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                <div
                    className="h-full rounded-full bg-cyan-400 transition-all"
                    style={{ width: `${value}%` }}
                />
            </div>
        </div>
    );
}

function InfoCard({
    title,
    value,
    description,
}: {
    title: string;
    value: string;
    description: string;
}) {
    return (
        <div className="rounded-xl border border-slate-800 bg-[#0b1929] p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-600">
                {title}
            </p>

            <p className="mt-2 text-xl font-bold text-white">
                {value}
            </p>

            <p className="mt-1 text-xs text-slate-500">
                {description}
            </p>
        </div>
    );
}