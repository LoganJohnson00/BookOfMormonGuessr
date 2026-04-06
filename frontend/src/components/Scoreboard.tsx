import type { RoundResult } from "../types";

interface Props {
  currentRound: number;
  results: RoundResult[];
}

export default function Scoreboard({ currentRound, results }: Props) {
  const totalDistance = results.reduce((sum, r) => sum + r.distance, 0);

  return (
    <div className="flex items-center justify-between bg-white rounded-xl border border-border px-5 py-3 shadow-sm">
      <div className="flex gap-1.5">
        {[1, 2, 3, 4, 5].map((r) => {
          const result = results.find((res) => res.round === r);
          const isCurrent = r === currentRound;
          return (
            <div
              key={r}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                result
                  ? result.distance === 0
                    ? "bg-success text-white"
                    : result.distance <= 10
                      ? "bg-gold text-white"
                      : "bg-ink-muted text-white"
                  : isCurrent
                    ? "bg-ink text-parchment ring-2 ring-ink/30 ring-offset-2"
                    : "bg-parchment-dark text-ink-muted"
              }`}
            >
              {r}
            </div>
          );
        })}
      </div>

      <div className="text-right">
        <div className="text-xs text-ink-muted font-medium uppercase tracking-wide">
          Verses Away
        </div>
        <div className="text-xl font-bold text-ink font-mono">{totalDistance}</div>
      </div>
    </div>
  );
}
