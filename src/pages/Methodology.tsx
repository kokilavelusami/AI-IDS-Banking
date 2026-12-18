import {
    Activity,
    BrainCircuit,
    CheckCircle2,
    Database,
    Network,
    Search,
    ShieldCheck,
    SlidersHorizontal,
} from "lucide-react";

const features = [
    "duration",
    "src_bytes",
    "dst_bytes",
    "src_pkts",
    "dst_pkts",
    "src_load",
    "dst_load",
    "rate",
    "sttl",
    "dttl",
    "swin",
    "dwin",
];

const steps = [
    {
        number: "01",
        title: "Network Traffic Input",
        description:
            "Network traffic records are collected and represented using selected traffic features.",
        icon: Network,
    },
    {
        number: "02",
        title: "Feature Processing",
        description:
            "The selected traffic features are prepared in a consistent format for model prediction.",
        icon: SlidersHorizontal,
    },
    {
        number: "03",
        title: "Random Forest Classification",
        description:
            "The Random Forest classifier analyzes the traffic features and predicts the class.",
        icon: Activity,
    },
    {
        number: "04",
        title: "Intrusion Prediction",
        description:
            "The traffic is classified as either normal traffic or intrusion traffic.",
        icon: ShieldCheck,
    },
    {
        number: "05",
        title: "SHAP & LIME Explanation",
        description:
            "Explainability methods identify how individual features contributed to the prediction.",
        icon: BrainCircuit,
    },
];

export default function Methodology() {
    return (
        <div className="min-h-screen bg-[#07111f]">
            {/* HEADER */}
            <header className="border-b border-slate-800 bg-[#091525] px-8 py-6">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 ring-1 ring-cyan-400/20">
                        <Search className="h-5 w-5 text-cyan-400" />
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold text-white">
                            Methodology
                        </h1>

                        <p className="mt-1 text-sm text-slate-500">
                            AI-based intrusion detection and explainability
                            framework
                        </p>
                    </div>
                </div>
            </header>

            <main className="space-y-6 p-8">

                {/* INTRODUCTION */}
                <section className="rounded-xl border border-slate-800 bg-[#0b1929] p-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-400">
                        Proposed Framework
                    </p>

                    <h2 className="mt-2 text-xl font-semibold text-white">
                        AI Framework for Intrusion Detection Using SHAP and LIME
                        in Banking Sector
                    </h2>

                    <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-400">
                        The proposed framework uses a Random Forest classifier
                        to identify potential network intrusions from traffic
                        features. SHAP and LIME are then used as explainability
                        techniques to understand the factors contributing to
                        individual model predictions.
                    </p>
                </section>

                {/* PIPELINE */}
                <section className="rounded-xl border border-slate-800 bg-[#0b1929] p-6">
                    <div className="mb-6">
                        <h2 className="font-semibold text-white">
                            Detection Pipeline
                        </h2>

                        <p className="mt-1 text-xs text-slate-500">
                            End-to-end processing flow of the proposed framework
                        </p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
                        {steps.map((step, index) => {
                            const Icon = step.icon;

                            return (
                                <div
                                    key={step.number}
                                    className="relative rounded-xl border border-slate-800 bg-[#07111f] p-5"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/10">
                                            <Icon className="h-4 w-4 text-cyan-400" />
                                        </div>

                                        <span className="text-[10px] font-bold tracking-wider text-slate-600">
                                            {step.number}
                                        </span>
                                    </div>

                                    <h3 className="mt-4 text-sm font-semibold text-slate-200">
                                        {step.title}
                                    </h3>

                                    <p className="mt-2 text-xs leading-5 text-slate-500">
                                        {step.description}
                                    </p>

                                    {index < steps.length - 1 && (
                                        <div className="absolute -right-3 top-1/2 hidden h-px w-3 bg-slate-700 xl:block" />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* MODEL + XAI */}
                <section className="grid gap-6 lg:grid-cols-3">

                    {/* RANDOM FOREST */}
                    <div className="rounded-xl border border-slate-800 bg-[#0b1929] p-6">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-400/10">
                            <Activity className="h-5 w-5 text-cyan-400" />
                        </div>

                        <h2 className="mt-4 font-semibold text-white">
                            Random Forest
                        </h2>

                        <p className="mt-2 text-xs leading-6 text-slate-500">
                            Random Forest is the primary classification model
                            used to analyze the network traffic features and
                            determine whether the traffic represents normal
                            activity or an intrusion.
                        </p>

                        <div className="mt-5 rounded-lg border border-slate-800 bg-[#07111f] p-3">
                            <p className="text-[10px] uppercase tracking-wider text-slate-600">
                                Role
                            </p>

                            <p className="mt-1 text-sm font-medium text-cyan-300">
                                Intrusion Classification
                            </p>
                        </div>
                    </div>

                    {/* SHAP */}
                    <div className="rounded-xl border border-slate-800 bg-[#0b1929] p-6">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-400/10">
                            <BrainCircuit className="h-5 w-5 text-violet-400" />
                        </div>

                        <h2 className="mt-4 font-semibold text-white">
                            SHAP
                        </h2>

                        <p className="mt-2 text-xs leading-6 text-slate-500">
                            SHAP is used to explain the contribution of
                            individual features to a Random Forest prediction,
                            helping identify which traffic characteristics
                            influenced the result.
                        </p>

                        <div className="mt-5 rounded-lg border border-slate-800 bg-[#07111f] p-3">
                            <p className="text-[10px] uppercase tracking-wider text-slate-600">
                                Role
                            </p>

                            <p className="mt-1 text-sm font-medium text-violet-300">
                                Feature Contribution
                            </p>
                        </div>
                    </div>

                    {/* LIME */}
                    <div className="rounded-xl border border-slate-800 bg-[#0b1929] p-6">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-400/10">
                            <Search className="h-5 w-5 text-emerald-400" />
                        </div>

                        <h2 className="mt-4 font-semibold text-white">
                            LIME
                        </h2>

                        <p className="mt-2 text-xs leading-6 text-slate-500">
                            LIME provides a local explanation for an individual
                            prediction by showing which features contributed
                            positively or negatively to that decision.
                        </p>

                        <div className="mt-5 rounded-lg border border-slate-800 bg-[#07111f] p-3">
                            <p className="text-[10px] uppercase tracking-wider text-slate-600">
                                Role
                            </p>

                            <p className="mt-1 text-sm font-medium text-emerald-300">
                                Local Explanation
                            </p>
                        </div>
                    </div>

                </section>

                {/* FEATURES */}
                <section className="rounded-xl border border-slate-800 bg-[#0b1929] p-6">
                    <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-400/10">
                            <Database className="h-5 w-5 text-cyan-400" />
                        </div>

                        <div>
                            <h2 className="font-semibold text-white">
                                Network Traffic Features
                            </h2>

                            <p className="mt-1 text-xs text-slate-500">
                                Selected features used as model inputs
                            </p>
                        </div>
                    </div>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                        {features.map((feature, index) => (
                            <div
                                key={feature}
                                className="flex items-center gap-3 rounded-lg border border-slate-800 bg-[#07111f] px-4 py-3"
                            >
                                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-slate-800 text-[9px] font-semibold text-slate-500">
                                    {String(index + 1).padStart(2, "0")}
                                </span>

                                <span className="font-mono text-xs text-slate-300">
                                    {feature}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* OUTPUT */}
                <section className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-6">
                    <div className="flex items-start gap-4">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />

                        <div>
                            <h2 className="font-semibold text-cyan-300">
                                Framework Output
                            </h2>

                            <p className="mt-2 text-sm leading-6 text-slate-400">
                                The framework produces an intrusion prediction
                                along with a threat assessment. SHAP and LIME
                                provide additional explanations that help
                                understand why the Random Forest model produced
                                the prediction.
                            </p>
                        </div>
                    </div>
                </section>

            </main>
        </div>
    );
}