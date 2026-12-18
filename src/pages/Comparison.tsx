import {
    AlertTriangle,
    BrainCircuit,
    CheckCircle2,
    GitCompare,
    ShieldAlert,
    ShieldCheck,
} from "lucide-react";

const withoutXAI = [
    {
        label: "Prediction",
        value: "INTRUSION",
    },
    {
        label: "Risk Level",
        value: "HIGH",
    },
    {
        label: "Threat Score",
        value: "87 / 100",
    },
];

const withXAI = [
    {
        label: "Prediction",
        value: "INTRUSION",
    },
    {
        label: "Risk Level",
        value: "HIGH",
    },
    {
        label: "Threat Score",
        value: "87 / 100",
    },
];

const contributions = [
    { name: "src_bytes", value: "+0.82" },
    { name: "dst_bytes", value: "+0.67" },
    { name: "duration", value: "+0.51" },
    { name: "rate", value: "+0.43" },
];

export default function Comparison() {
    return (
        <div className="min-h-screen bg-[#07111f]">

            {/* Header */}
            <header className="border-b border-slate-800 bg-[#091525] px-8 py-6">

                <div className="flex items-center gap-3">

                    <div className="rounded-xl bg-cyan-400/10 p-3">
                        <GitCompare className="h-6 w-6 text-cyan-400" />
                    </div>

                    <div>
                        <div className="mb-1 text-xs uppercase tracking-[0.2em] text-cyan-400">
                            Explainable AI Analysis
                        </div>

                        <h1 className="text-2xl font-bold text-white">
                            Without XAI vs With XAI
                        </h1>

                        <p className="mt-1 text-sm text-slate-500">
                            Compare a traditional black-box prediction with an
                            explainable AI approach.
                        </p>
                    </div>

                </div>

            </header>

            <main className="space-y-6 p-8">

                {/* Introduction */}
                <section className="rounded-xl border border-slate-800 bg-[#0b1929] p-6">

                    <div className="flex gap-4">

                        <div className="rounded-lg bg-cyan-400/10 p-3">
                            <BrainCircuit className="h-5 w-5 text-cyan-400" />
                        </div>

                        <div>

                            <h2 className="font-semibold text-white">
                                Why Explainability Matters
                            </h2>

                            <p className="mt-2 max-w-4xl text-sm leading-relaxed text-slate-500">
                                A machine learning model can identify suspicious
                                network activity, but the prediction alone does not
                                explain why the traffic was classified as an intrusion.
                                Explainable AI provides additional insight into the
                                factors behind the model's decision.
                            </p>

                        </div>

                    </div>

                </section>

                {/* Comparison */}
                <section className="grid gap-6 xl:grid-cols-2">

                    {/* WITHOUT XAI */}
                    <div className="rounded-xl border border-red-400/20 bg-[#0b1929]">

                        <div className="border-b border-red-400/10 bg-red-400/5 p-6">

                            <div className="flex items-center gap-3">

                                <div className="rounded-lg bg-red-400/10 p-2">
                                    <ShieldAlert className="h-5 w-5 text-red-400" />
                                </div>

                                <div>
                                    <h2 className="font-semibold text-white">
                                        Without XAI
                                    </h2>

                                    <p className="text-xs text-slate-600">
                                        Black-box prediction
                                    </p>
                                </div>

                            </div>

                        </div>

                        <div className="p-6">

                            {/* Model */}
                            <div className="rounded-lg border border-slate-800 bg-[#07111f] p-5 text-center">

                                <p className="text-[10px] uppercase tracking-widest text-slate-600">
                                    Machine Learning Model
                                </p>

                                <p className="mt-2 text-lg font-bold text-white">
                                    Random Forest
                                </p>

                            </div>

                            <div className="flex justify-center py-3 text-slate-700">
                                ↓
                            </div>

                            {/* Prediction */}
                            <div className="rounded-lg border border-red-400/20 bg-red-400/5 p-5">

                                <div className="flex items-center justify-between">

                                    <div>
                                        <p className="text-[10px] uppercase tracking-wider text-slate-600">
                                            Prediction
                                        </p>

                                        <p className="mt-1 text-xl font-bold text-red-400">
                                            INTRUSION
                                        </p>
                                    </div>

                                    <AlertTriangle className="h-6 w-6 text-red-400" />

                                </div>

                            </div>

                            {/* Results */}
                            <div className="mt-4 grid gap-3 sm:grid-cols-3">

                                {withoutXAI.map((item) => (
                                    <div
                                        key={item.label}
                                        className="rounded-lg border border-slate-800 bg-[#07111f] p-4"
                                    >

                                        <p className="text-[9px] uppercase tracking-wider text-slate-600">
                                            {item.label}
                                        </p>

                                        <p className="mt-2 text-xs font-bold text-slate-300">
                                            {item.value}
                                        </p>

                                    </div>
                                ))}

                            </div>

                            {/* Problem */}
                            <div className="mt-5 rounded-lg border border-red-400/10 bg-red-400/5 p-5">

                                <div className="flex gap-3">

                                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />

                                    <div>

                                        <p className="text-sm font-semibold text-red-300">
                                            The problem
                                        </p>

                                        <p className="mt-2 text-xs leading-relaxed text-slate-500">
                                            The model provides a prediction, but the
                                            security analyst cannot easily determine
                                            which network features caused the decision.
                                        </p>

                                    </div>

                                </div>

                            </div>

                            <div className="mt-5 rounded-lg bg-slate-800/50 p-4 text-center">

                                <p className="text-xs font-semibold text-slate-400">
                                    INTRUSION — BUT WHY?
                                </p>

                                <p className="mt-1 text-[10px] text-slate-600">
                                    Decision is difficult to interpret.
                                </p>

                            </div>

                        </div>

                    </div>

                    {/* WITH XAI */}
                    <div className="rounded-xl border border-emerald-400/20 bg-[#0b1929]">

                        <div className="border-b border-emerald-400/10 bg-emerald-400/5 p-6">

                            <div className="flex items-center gap-3">

                                <div className="rounded-lg bg-emerald-400/10 p-2">
                                    <ShieldCheck className="h-5 w-5 text-emerald-400" />
                                </div>

                                <div>
                                    <h2 className="font-semibold text-white">
                                        With XAI
                                    </h2>

                                    <p className="text-xs text-slate-600">
                                        Explainable prediction
                                    </p>
                                </div>

                            </div>

                        </div>

                        <div className="p-6">

                            {/* Model */}
                            <div className="rounded-lg border border-slate-800 bg-[#07111f] p-5 text-center">

                                <p className="text-[10px] uppercase tracking-widest text-slate-600">
                                    Machine Learning Model
                                </p>

                                <p className="mt-2 text-lg font-bold text-white">
                                    Random Forest
                                </p>

                            </div>

                            <div className="flex justify-center py-3 text-slate-700">
                                ↓
                            </div>

                            {/* Prediction */}
                            <div className="rounded-lg border border-red-400/20 bg-red-400/5 p-5">

                                <div className="flex items-center justify-between">

                                    <div>
                                        <p className="text-[10px] uppercase tracking-wider text-slate-600">
                                            Prediction
                                        </p>

                                        <p className="mt-1 text-xl font-bold text-red-400">
                                            INTRUSION
                                        </p>
                                    </div>

                                    <AlertTriangle className="h-6 w-6 text-red-400" />

                                </div>

                            </div>

                            {/* Results */}
                            <div className="mt-4 grid gap-3 sm:grid-cols-3">

                                {withXAI.map((item) => (
                                    <div
                                        key={item.label}
                                        className="rounded-lg border border-slate-800 bg-[#07111f] p-4"
                                    >

                                        <p className="text-[9px] uppercase tracking-wider text-slate-600">
                                            {item.label}
                                        </p>

                                        <p className="mt-2 text-xs font-bold text-slate-300">
                                            {item.value}
                                        </p>

                                    </div>
                                ))}

                            </div>

                            {/* Explanation */}
                            <div className="mt-5 rounded-lg border border-emerald-400/10 bg-emerald-400/5 p-5">

                                <div className="flex gap-3">

                                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />

                                    <div>

                                        <p className="text-sm font-semibold text-emerald-300">
                                            The prediction is explained
                                        </p>

                                        <p className="mt-2 text-xs leading-relaxed text-slate-500">
                                            SHAP and LIME identify the network features
                                            that influenced this specific intrusion
                                            prediction.
                                        </p>

                                    </div>

                                </div>

                            </div>

                            {/* Feature contributions */}
                            <div className="mt-5 rounded-lg border border-slate-800 bg-[#07111f] p-5">

                                <p className="text-[10px] uppercase tracking-wider text-slate-600">
                                    Top Contributing Features
                                </p>

                                <div className="mt-4 space-y-3">

                                    {contributions.map((item) => (
                                        <div
                                            key={item.name}
                                            className="flex items-center justify-between"
                                        >

                                            <span className="font-mono text-xs text-slate-400">
                                                {item.name}
                                            </span>

                                            <span className="font-mono text-xs font-bold text-red-400">
                                                {item.value}
                                            </span>

                                        </div>
                                    ))}

                                </div>

                            </div>

                            <div className="mt-5 rounded-lg bg-emerald-400/5 p-4 text-center">

                                <p className="text-xs font-semibold text-emerald-300">
                                    INTRUSION — NOW EXPLAINED
                                </p>

                                <p className="mt-1 text-[10px] text-slate-600">
                                    Security analysts can understand the model's decision.
                                </p>

                            </div>

                        </div>

                    </div>

                </section>

                {/* Conclusion */}
                <section className="rounded-xl border border-cyan-400/10 bg-cyan-400/5 p-6">

                    <div className="flex gap-4">

                        <div className="rounded-lg bg-cyan-400/10 p-3">
                            <CheckCircle2 className="h-5 w-5 text-cyan-400" />
                        </div>

                        <div>

                            <h2 className="font-semibold text-white">
                                Framework Advantage
                            </h2>

                            <p className="mt-2 text-sm leading-relaxed text-slate-500">
                                The proposed framework combines intrusion detection
                                with explainability. Random Forest identifies suspicious
                                traffic, while SHAP and LIME provide interpretable
                                information about the factors behind the prediction.
                                This helps reduce the black-box nature of machine learning
                                in banking security analysis.
                            </p>

                        </div>

                    </div>

                </section>

            </main>

        </div>
    );
}