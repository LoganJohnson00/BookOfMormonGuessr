import type { GuessResponse } from "../types";

interface Props {
  result: GuessResponse;
  onNext: () => void;
  isLastRound: boolean;
}

export default function RoundResult({ result, onNext, isLastRound }: Props) {
  const isPerfect = result.distance === 0;
  const isClose = result.distance <= 10;

  return (
    <div className="bg-white rounded-xl border border-border p-6 text-center shadow-sm">
      <div className="mb-4">
        {isPerfect ? (
          <div className="text-4xl font-bold text-success">Perfect!</div>
        ) : isClose ? (
          <div className="text-4xl font-bold text-gold">So Close!</div>
        ) : (
          <div className="text-4xl font-bold text-ink">
            {result.distance} verse{result.distance !== 1 ? "s" : ""} away
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
        <div>
          <div className="text-ink-muted font-medium uppercase tracking-wide text-xs mb-1">
            Actual
          </div>
          <div className="font-serif font-bold text-ink">
            {result.actualReference}
          </div>
        </div>
        <div>
          <div className="text-ink-muted font-medium uppercase tracking-wide text-xs mb-1">
            Your Guess
          </div>
          <div className="font-serif font-bold text-ink">
            {result.guessReference}
          </div>
        </div>
      </div>

      <div className="text-sm text-ink-muted mb-5">
        {result.distance === 0
          ? "Exact match!"
          : `${result.distance} verse${result.distance !== 1 ? "s" : ""} away`}
      </div>

      <button
        onClick={onNext}
        className="bg-ink text-parchment font-semibold px-8 py-3 rounded-lg hover:bg-ink-light transition-colors cursor-pointer"
      >
        {isLastRound ? "See Final Score" : "Next Round"}
      </button>
    </div>
  );
}
