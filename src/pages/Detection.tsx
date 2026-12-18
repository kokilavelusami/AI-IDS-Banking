
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
    Activity,
    AlertCircle,
    ArrowLeft,
    BrainCircuit,
    CheckCircle2,
    LoaderCircle,
    ShieldAlert,
    ShieldCheck,
} from "lucide-react";

const API = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const features = [
    "Flow Duration",
    "Total Fwd Packets",
    "Total Backward Packets",
    "Total Length of Fwd Packets",
    "Total Length of Bwd Packets",
    "Flow Bytes/s",
    "Flow Packets/s",
    "Flow IAT Mean",
    "Packet Length Mean",
    "SYN Flag Count",
    "ACK Flag Count",
    "Init_Win_bytes_forward",
];

type Network = {
    network_id: number;
    actual_label: string;
    can_predict: boolean;
    features: Record<string, number> | null;
};

type Prediction = {
    network_id: number;
    actual_label: string;
    prediction: string;
    confidence: number;
    alert: string;
    features: Record<string, number>;
};

type RouteState = {
    networkId?: number;
};

async function postRequest(url: string) {
    const response = await fetch(url, { method: "POST" });
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || "Request failed.");
    }

    return data;
}

function ExplanationView({ value }: { value: unknown }): ReactNode {
    if (value === null || value === undefined) {
        return <span className="text-slate-500">No explanation data.</span>;
    }

    if (typeof value === "number") {
        return <span className="font-medium text-cyan-300">{value.toFixed(5)}</span>;
    }

    if (typeof value === "string" || typeof value === "boolean") {
        return <span className="break-all text-slate-300">{String(value)}</span>;
    }

    if (Array.isArray(value)) {
        return (
            <div className="space-y-2">
                {value.map((item, index) => (
                    <div key={index} className="rounded-lg bg-[#07111f] p-3">
                        <ExplanationView value={item} />
                    </div>
                ))}
            </div>
        );
    }

    if (typeof value === "object") {
        return (
            <div className="space-y-3">
                {Object.entries(value as Record<string, unknown>).map(([key, item]) => (
                    <div
                        key={key}
                        className="flex flex-col gap-1 border-b border-slate-800 pb-2 sm:flex-row sm:justify-between"
                    >
                        <span className="text-sm text-slate-400">{key.replaceAll("_", " ")}</span>
                        <div className="text-sm sm:max-w-[65%] sm:text-right">
                            <ExplanationView value={item} />
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    return <span className="text-slate-400">{String(value)}</span>;
}

export default function Detection() {
    const location = useLocation();
    const navigate = useNavigate();

    const networkId = (location.state as RouteState | null)?.networkId;

    const [network, setNetwork] = useState<Network | null>(null);
    const [prediction, setPrediction] = useState<Prediction | null>(null);
    const [shapResult, setShapResult] = useState<unknown>(null);
    const [limeResult, setLimeResult] = useState<unknown>(null);

    const [loading, setLoading] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);
    const [error, setError] = useState("");
    const [shapError, setShapError] = useState("");
    const [limeError, setLimeError] = useState("");

    useEffect(() => {
        if (networkId === undefined || !Number.isInteger(networkId) || networkId < 0) {
            setNetwork(null);
            return;
        }

        let cancelled = false;

        const loadSelectedNetwork = async () => {
            setLoading(true);
            setError("");
            setPrediction(null);
            setShapResult(null);
            setLimeResult(null);
            setShapError("");
            setLimeError("");

            try {
                const response = await fetch(
                    `${API}/dataset/networks?skip=${networkId}&limit=1`
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.detail || "Unable to load selected network.");
                }

                if (!data.networks || data.networks.length === 0) {
                    throw new Error("Selected network was not found.");
                }

                if (!cancelled) {
                    setNetwork(data.networks[0]);
                }
            } catch (err) {
                if (!cancelled) {
                    setError(err instanceof Error ? err.message : "Unable to load network.");
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        loadSelectedNetwork();

        return () => {
            cancelled = true;
        };
    }, [networkId]);

    const analyzeNetwork = async () => {
        if (!network || !network.can_predict) return;

        setAnalyzing(true);
        setError("");
        setPrediction(null);
        setShapResult(null);
        setLimeResult(null);
        setShapError("");
        setLimeError("");

        const id = network.network_id;

        const requests = await Promise.allSettled([
            postRequest(`${API}/dataset/networks/${id}/predict`),
            postRequest(`${API}/dataset/networks/${id}/shap`),
            postRequest(`${API}/dataset/networks/${id}/lime`),
        ]);

        const [predictionResponse, shapResponse, limeResponse] = requests;

        if (predictionResponse.status === "fulfilled") {
            setPrediction(predictionResponse.value as Prediction);
        } else {
            setError(predictionResponse.reason instanceof Error
                ? predictionResponse.reason.message
                : "Prediction failed.");
        }

        if (shapResponse.status === "fulfilled") {
            setShapResult(shapResponse.value);
        } else {
            setShapError(shapResponse.reason instanceof Error
                ? shapResponse.reason.message
                : "SHAP explanation failed.");
        }

        if (limeResponse.status === "fulfilled") {
            setLimeResult(limeResponse.value);
        } else {
            setLimeError(limeResponse.reason instanceof Error
                ? limeResponse.reason.message
                : "LIME explanation failed.");
        }

        setAnalyzing(false);
    };

    if (networkId === undefined) {
        return (
            <main className="min-h-screen bg-[#07111f] p-8 text-slate-100">
                <div className="mx-auto max-w-3xl rounded-2xl border border-slate-800 bg-[#0b1929] p-8 text-center">
                    <Activity className="mx-auto mb-4 h-10 w-10 text-cyan-400" />
                    <h1 className="text-2xl font-bold">Intrusion Detection</h1>
                    <p className="mt-3 text-sm text-slate-400">
                        Select a network from Network Batch to begin its individual analysis.
                    </p>
                    <button
                        onClick={() => navigate("/network-batch")}
                        className="mt-6 rounded-lg bg-cyan-600 px-5 py-3 font-semibold text-white hover:bg-cyan-500"
                    >
                        Browse Network Batch
                    </button>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen space-y-7 bg-[#07111f] p-6 text-slate-100 md:p-8">
            <header className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-cyan-400">
                        Individual Network Analysis
                    </p>
                    <h1 className="text-2xl font-bold">Intrusion Detection</h1>
                    <p className="mt-2 text-sm text-slate-400">
                        Analyze the selected CIC-IDS-2017 network record.
                    </p>
                </div>

                <button
                    onClick={() => navigate("/network-batch")}
                    className="flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Network Batch
                </button>
            </header>

            {loading && (
                <div className="rounded-xl border border-slate-800 bg-[#0b1929] p-6 text-center text-slate-400">
                    <LoaderCircle className="mx-auto mb-2 h-6 w-6 animate-spin" />
                    Loading selected network...
                </div>
            )}

            {error && (
                <div className="flex items-center gap-3 rounded-xl border border-red-500/30 bg-red-500/5 p-4 text-sm text-red-400">
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    {error}
                </div>
            )}

            {network && !loading && (
                <>
                    <section className="rounded-xl border border-slate-800 bg-[#0b1929] p-6">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <div>
                                <p className="text-xs text-slate-500">Selected Dataset Record</p>
                                <h2 className="mt-1 text-xl font-bold">
                                    Network #{network.network_id}
                                </h2>
                                <p className="mt-2 text-sm text-slate-400">
                                    Actual dataset label:{" "}
                                    <span className="font-semibold text-white">
                                        {network.actual_label}
                                    </span>
                                </p>
                            </div>

                            <span className={`rounded-full px-3 py-2 text-xs font-semibold ${network.can_predict
                                ? "bg-emerald-400/10 text-emerald-400"
                                : "bg-red-400/10 text-red-400"
                                }`}>
                                {network.can_predict ? "VALID RECORD" : "INVALID RECORD"}
                            </span>
                        </div>

                        {network.features && (
                            <>
                                <div className="mb-4 mt-7 flex items-center gap-2">
                                    <Activity className="h-5 w-5 text-cyan-400" />
                                    <h3 className="font-semibold">12 Network Features</h3>
                                </div>

                                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                                    {features.map((feature) => (
                                        <div
                                            key={feature}
                                            className="rounded-lg border border-slate-800 bg-[#07111f] p-4"
                                        >
                                            <p className="text-xs text-slate-500">{feature}</p>
                                            <p className="mt-2 break-all text-sm font-semibold text-white">
                                                {network.features?.[feature] ?? "—"}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}

                        {!network.can_predict && (
                            <p className="mt-5 text-sm text-red-400">
                                This record contains missing or invalid feature values and cannot be analyzed.
                                Please select another valid record from Network Batch.
                            </p>
                        )}

                        <button
                            onClick={analyzeNetwork}
                            disabled={!network.can_predict || analyzing}
                            className="mt-6 flex items-center gap-2 rounded-lg bg-cyan-600 px-6 py-3 font-semibold text-white transition hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {analyzing ? (
                                <>
                                    <LoaderCircle className="h-5 w-5 animate-spin" />
                                    Analyzing Network...
                                </>
                            ) : (
                                <>
                                    <Activity className="h-5 w-5" />
                                    Analyze Selected Network
                                </>
                            )}
                        </button>
                    </section>

                    {prediction && (
                        <section className={`rounded-xl border p-6 ${prediction.prediction === "Intrusion"
                            ? "border-red-500/40 bg-red-500/5"
                            : "border-emerald-500/40 bg-emerald-500/5"
                            }`}>
                            <div className="flex items-center gap-3">
                                {prediction.prediction === "Intrusion" ? (
                                    <ShieldAlert className="h-8 w-8 text-red-400" />
                                ) : (
                                    <ShieldCheck className="h-8 w-8 text-emerald-400" />
                                )}
                                <div>
                                    <p className="text-xs text-slate-400">Random Forest Result</p>
                                    <h2 className="text-xl font-bold">{prediction.prediction}</h2>
                                </div>
                            </div>

                            <p className={`mt-4 text-lg font-bold ${prediction.prediction === "Intrusion"
                                ? "text-red-400"
                                : "text-emerald-400"
                                }`}>
                                {prediction.alert}
                            </p>

                            <p className="mt-2 text-sm text-slate-300">
                                Confidence: <strong>{prediction.confidence}%</strong>
                            </p>

                            <p className="mt-1 text-xs text-slate-500">
                                Actual dataset label: {prediction.actual_label}
                            </p>
                        </section>
                    )}

                    {(prediction || shapResult || limeResult || shapError || limeError) && (
                        <section className="grid gap-5 xl:grid-cols-2">
                            <div className="rounded-xl border border-slate-800 bg-[#0b1929] p-6">
                                <div className="mb-5 flex items-center gap-3">
                                    <BrainCircuit className="h-6 w-6 text-violet-400" />
                                    <div>
                                        <h2 className="font-bold">SHAP Explanation</h2>
                                        <p className="text-xs text-slate-500">
                                            Feature contribution for this network
                                        </p>
                                    </div>
                                </div>

                                {shapError ? (
                                    <p className="text-sm text-red-400">{shapError}</p>
                                ) : shapResult ? (
                                    <ExplanationView value={shapResult} />
                                ) : (
                                    <p className="text-sm text-slate-500">SHAP result not available.</p>
                                )}
                            </div>

                            <div className="rounded-xl border border-slate-800 bg-[#0b1929] p-6">
                                <div className="mb-5 flex items-center gap-3">
                                    <CheckCircle2 className="h-6 w-6 text-emerald-400" />
                                    <div>
                                        <h2 className="font-bold">LIME Explanation</h2>
                                        <p className="text-xs text-slate-500">
                                            Local explanation for this network
                                        </p>
                                    </div>
                                </div>

                                {limeError ? (
                                    <p className="text-sm text-red-400">{limeError}</p>
                                ) : limeResult ? (
                                    <ExplanationView value={limeResult} />
                                ) : (
                                    <p className="text-sm text-slate-500">LIME result not available.</p>
                                )}
                            </div>
                        </section>
                    )}
                </>
            )}
        </main>
    );
}
