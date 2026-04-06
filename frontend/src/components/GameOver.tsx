import type { RoundResult } from "../types";

interface Props {
  rounds: RoundResult[];
  onPlayAgain: () => void;
}

export default function GameOver({ rounds, onPlayAgain }: Props) {
  const totalDistance = rounds.reduce((sum, r) => sum + r.distance, 0);

  const getRating = (distance: number) => {
    if (distance === 0) return "Scripture Scholar";
    if (distance <= 25) return "Gospel Doctrine Teacher";
    if (distance <= 100) return "Seminary Student";
    if (distance <= 500) return "Primary Kid";
    return "Investigator";
  };

  return (
    <div className="bg-white rounded-xl border border-border p-8 text-center shadow-sm max-w-lg mx-auto">
      <h2 className="font-serif text-3xl font-bold text-ink mb-2">
        Game Over
      </h2>
      <p className="text-ink-muted mb-6">{getRating(totalDistance)}</p>

      <div className="text-6xl font-bold text-ink mb-1">{totalDistance}</div>
      <p className="text-sm text-ink-muted mb-8">Total verses away (lower is better)</p>

      <div className="space-y-2 mb-8">
        {rounds.map((r) => (
          <div
            key={r.round}
            className="flex items-center justify-between text-sm bg-parchment-dark rounded-lg px-4 py-2.5"
          >
            <span className="text-ink-muted font-medium">
              Round {r.round}
            </span>
            <span className="font-serif text-ink">
              {r.actualReference}
            </span>
            <span className="font-mono text-xs text-ink-muted">
              {r.distance}v away
            </span>
            <span className="font-bold text-ink w-16 text-right">
              +{r.distance}
            </span>
          </div>
        ))}
      </div>

      <button
        onClick={onPlayAgain}
        className="bg-ink text-parchment font-semibold px-10 py-3 rounded-lg hover:bg-ink-light transition-colors cursor-pointer"
      >
        Play Again
      </button>
    </div>
  );
}
