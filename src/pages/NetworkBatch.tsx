
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    AlertCircle,
    ArrowRight,
    ChevronLeft,
    ChevronRight,
    Database,
    LoaderCircle,
} from "lucide-react";

const API = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
const PAGE_SIZE = 20;

type Network = {
    network_id: number;
    actual_label: string;
    can_predict: boolean;
    features: Record<string, number> | null;
};

type DatasetSummary = {
    total_records: number;
};

export default function NetworkBatch() {
    const navigate = useNavigate();

    const [networks, setNetworks] = useState<Network[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [batch, setBatch] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const totalBatches = Math.ceil(totalRecords / PAGE_SIZE);

    useEffect(() => {
        const loadSummary = async () => {
            try {
                const response = await fetch(`${API}/dataset/summary`);
                const data: DatasetSummary = await response.json();

                if (!response.ok) {
                    throw new Error("Unable to load dataset summary.");
                }

                setTotalRecords(data.total_records);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Unable to load dataset.");
            }
        };

        loadSummary();
    }, []);

    useEffect(() => {
        let cancelled = false;

        const loadBatch = async () => {
            setLoading(true);
            setError("");

            try {
                const skip = (batch - 1) * PAGE_SIZE;
                const response = await fetch(
                    `${API}/dataset/networks?skip=${skip}&limit=${PAGE_SIZE}`
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.detail || "Unable to load network records.");
                }

                if (!cancelled) {
                    setNetworks(data.networks || []);
                }
            } catch (err) {
                if (!cancelled) {
                    setError(err instanceof Error ? err.message : "Unable to load records.");
                    setNetworks([]);
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        loadBatch();

        return () => {
            cancelled = true;
        };
    }, [batch]);

    const visibleBatches = () => {
        const pages = new Set<number>([1, totalBatches]);

        for (let page = Math.max(1, batch - 2); page <= Math.min(totalBatches, batch + 2); page++) {
            pages.add(page);
        }

        return [...pages].filter((page) => page > 0).sort((a, b) => a - b);
    };

    const selectNetwork = (network: Network) => {
        navigate("/detection", {
            state: { networkId: network.network_id },
        });
    };

    const firstRecord = (batch - 1) * PAGE_SIZE + 1;
    const lastRecord = Math.min(batch * PAGE_SIZE, totalRecords);

    return (
        <main className="min-h-screen space-y-7 bg-[#07111f] p-6 text-slate-100 md:p-8">
            <header>
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-cyan-400">
                    CIC-IDS-2017 Dataset
                </p>
                <h1 className="text-2xl font-bold">Network Batch</h1>
                <p className="mt-2 text-sm text-slate-400">
                    Browse actual dataset records and select an individual network for analysis.
                </p>
            </header>

            <section className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-800 bg-[#0b1929] p-5">
                    <Database className="mb-3 h-5 w-5 text-cyan-400" />
                    <p className="text-xs text-slate-500">Total Dataset Records</p>
                    <p className="mt-2 text-xl font-bold">
                        {totalRecords.toLocaleString("en-IN")}
                    </p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#0b1929] p-5">
                    <p className="text-xs text-slate-500">Current Batch</p>
                    <p className="mt-2 text-xl font-bold">Batch {batch}</p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#0b1929] p-5">
                    <p className="text-xs text-slate-500">Records in This Batch</p>
                    <p className="mt-2 text-xl font-bold">
                        {loading ? "Loading..." : networks.length}
                    </p>
                </div>
            </section>

            <section className="rounded-xl border border-slate-800 bg-[#0b1929] p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="font-semibold">Select a Batch</h2>
                        <p className="mt-1 text-xs text-slate-500">
                            Each batch contains up to 20 dataset records.
                        </p>
                    </div>

                    <span className="text-sm text-slate-400">
                        {totalBatches.toLocaleString("en-IN")} batches
                    </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <button
                        onClick={() => setBatch((current) => Math.max(1, current - 1))}
                        disabled={batch === 1 || loading}
                        className="rounded-lg border border-slate-700 p-2 disabled:opacity-30"
                        aria-label="Previous batch"
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </button>

                    {visibleBatches().map((page, index, pages) => (
                        <div key={page} className="flex items-center gap-2">
                            {index > 0 && page - pages[index - 1] > 1 && (
                                <span className="px-1 text-slate-500">...</span>
                            )}

                            <button
                                onClick={() => setBatch(page)}
                                disabled={loading}
                                className={`min-w-10 rounded-lg px-3 py-2 text-sm font-semibold ${batch === page
                                    ? "bg-cyan-600 text-white"
                                    : "border border-slate-700 text-slate-300 hover:bg-slate-800"
                                    }`}
                            >
                                {page}
                            </button>
                        </div>
                    ))}

                    <button
                        onClick={() => setBatch((current) => Math.min(totalBatches, current + 1))}
                        disabled={batch >= totalBatches || loading || totalBatches === 0}
                        className="rounded-lg border border-slate-700 p-2 disabled:opacity-30"
                        aria-label="Next batch"
                    >
                        <ChevronRight className="h-4 w-4" />
                    </button>
                </div>

                <p className="mt-4 text-xs text-slate-500">
                    Showing batch numbers around your current selection. Use the arrows to move through batches.
                </p>
            </section>

            <section className="rounded-xl border border-slate-800 bg-[#0b1929] p-5">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-lg font-semibold">Batch {batch} Networks</h2>
                        <p className="mt-1 text-xs text-slate-500">
                            Dataset records {totalRecords > 0 ? `${firstRecord.toLocaleString("en-IN")}–${lastRecord.toLocaleString("en-IN")}` : "—"}
                        </p>
                    </div>

                    <span className="rounded-full bg-cyan-400/10 px-3 py-2 text-xs font-semibold text-cyan-400">
                        {PAGE_SIZE} records per batch
                    </span>
                </div>

                {loading && (
                    <div className="py-10 text-center text-sm text-slate-400">
                        <LoaderCircle className="mx-auto mb-3 h-6 w-6 animate-spin" />
                        Loading actual dataset records...
                    </div>
                )}

                {error && (
                    <div className="flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-400">
                        <AlertCircle className="h-5 w-5" />
                        {error}
                    </div>
                )}

                {!loading && !error && networks.length === 0 && (
                    <p className="py-8 text-center text-sm text-slate-500">
                        No dataset records found in this batch.
                    </p>
                )}

                {!loading && networks.length > 0 && (
                    <div className="space-y-3">
                        {networks.map((network) => (
                            <div
                                key={network.network_id}
                                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-[#07111f] p-4"
                            >
                                <div>
                                    <h3 className="font-semibold">
                                        Dataset Record #{network.network_id}
                                    </h3>

                                    <div className="mt-2 flex flex-wrap items-center gap-2">
                                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${network.actual_label.toLowerCase() === "normal"
                                            ? "bg-emerald-400/10 text-emerald-400"
                                            : "bg-red-400/10 text-red-400"
                                            }`}>
                                            {network.actual_label}
                                        </span>

                                        <span className={`text-xs ${network.can_predict ? "text-emerald-400" : "text-amber-400"
                                            }`}>
                                            {network.can_predict ? "Valid record" : "Invalid features"}
                                        </span>
                                    </div>
                                </div>

                                <button
                                    onClick={() => selectNetwork(network)}
                                    disabled={!network.can_predict}
                                    className="flex items-center gap-2 rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Select Network
                                    <ArrowRight className="h-4 w-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}
