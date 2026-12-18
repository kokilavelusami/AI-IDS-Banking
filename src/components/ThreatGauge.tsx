interface ThreatGaugeProps {
    score: number;
}

export default function ThreatGauge({
    score,
}: ThreatGaugeProps) {
    const radius = 70;
    const circumference = 2 * Math.PI * radius;
    const progress =
        circumference - (score / 100) * circumference;

    return (
        <div className="flex flex-col items-center justify-center py-4">
            <div className="relative h-48 w-48">
                <svg
                    className="h-full w-full -rotate-90"
                    viewBox="0 0 180 180"
                >
                    <circle
                        cx="90"
                        cy="90"
                        r={radius}
                        fill="none"
                        stroke="#1e293b"
                        strokeWidth="12"
                    />

                    <circle
                        cx="90"
                        cy="90"
                        r={radius}
                        fill="none"
                        stroke="#22d3ee"
                        strokeWidth="12"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={progress}
                    />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold text-white">
                        {score}
                    </span>

                    <span className="mt-1 text-xs uppercase tracking-widest text-slate-500">
                        Threat Score
                    </span>
                </div>
            </div>

            <div className="rounded-full bg-amber-400/10 px-4 py-1.5 text-xs font-semibold text-amber-400">
                Moderate Risk
            </div>
        </div>
    );
}