import { useState, useEffect, useCallback } from "react";
import { fetchStructure, startNewGame, fetchRound, submitGuess } from "./api";
import type {
  StructureResponse,
  VerseResponse,
  GuessResponse,
  RoundResult,
} from "./types";
import ScriptureDisplay from "./components/ScriptureDisplay";
import ReferencePicker from "./components/ReferencePicker";
import RoundResultCard from "./components/RoundResult";
import Scoreboard from "./components/Scoreboard";
import GameOver from "./components/GameOver";

type Phase = "loading" | "start" | "playing" | "result" | "gameover";

export default function App() {
  const [phase, setPhase] = useState<Phase>("loading");
  const [structure, setStructure] = useState<StructureResponse | null>(null);
  const [gameId, setGameId] = useState("");
  const [currentRound, setCurrentRound] = useState(1);
  const [verse, setVerse] = useState<VerseResponse | null>(null);
  const [lastResult, setLastResult] = useState<GuessResponse | null>(null);
  const [results, setResults] = useState<RoundResult[]>([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchStructure().then((s) => {
      setStructure(s);
      setPhase("start");
    });
  }, []);

  const handleStartGame = useCallback(async () => {
    setPhase("loading");
    const game = await startNewGame();
    setGameId(game.gameId);
    setCurrentRound(1);
    setVerse(game.firstVerse);
    setResults([]);
    setLastResult(null);
    setPhase("playing");
  }, []);

  const handleGuess = useCallback(
    async (book: string, chapter: number, verseNum: number) => {
      if (!verse || submitting) return;
      setSubmitting(true);
      const result = await submitGuess(gameId, {
        book,
        chapter,
        verse: verseNum,
        actualAbsoluteIndex: verse.absoluteIndex,
      });
      setLastResult(result);
      setResults((prev) => [
        ...prev,
        {
          round: currentRound,
          score: result.score,
          distance: result.distance,
          actualReference: result.actualReference,
          guessReference: result.guessReference,
        },
      ]);
      setSubmitting(false);
      setPhase("result");
    },
    [verse, gameId, currentRound, submitting]
  );

  const handleNextRound = useCallback(async () => {
    if (currentRound >= 5) {
      setPhase("gameover");
      return;
    }
    const nextRound = currentRound + 1;
    setPhase("loading");
    const nextVerse = await fetchRound(gameId, nextRound);
    setCurrentRound(nextRound);
    setVerse(nextVerse);
    setLastResult(null);
    setPhase("playing");
  }, [currentRound, gameId]);

  const handlePlayAgain = useCallback(async () => {
    await handleStartGame();
  }, [handleStartGame]);

  if (phase === "loading") {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-ink-muted animate-pulse font-serif text-xl">
          Loading...
        </div>
      </div>
    );
  }

  if (phase === "start") {
    return (
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-ink mb-3 tracking-tight">
            BoM-Guessr
          </h1>
          <p className="text-ink-muted mb-8 leading-relaxed">
            Read a scripture passage, then guess the Book, Chapter, and Verse.
            <br />
            5 rounds. Fewest verses away wins.
          </p>
          <button
            onClick={handleStartGame}
            className="bg-ink text-parchment font-semibold text-lg px-10 py-4 rounded-xl hover:bg-ink-light transition-colors cursor-pointer shadow-md"
          >
            Start Game
          </button>
        </div>
      </div>
    );
  }

  if (phase === "gameover") {
    return (
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <GameOver rounds={results} onPlayAgain={handlePlayAgain} />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col max-w-2xl mx-auto w-full px-4 py-6 gap-5">
      <Scoreboard currentRound={currentRound} results={results} />

      <div className="text-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-ink-muted">
          Round {currentRound} of 5
        </span>
        <h2 className="font-serif text-xl font-bold text-ink mt-1">
          Where is this verse?
        </h2>
      </div>

      {verse && <ScriptureDisplay verse={verse} />}

      {phase === "playing" && structure && (
        <ReferencePicker
          structure={structure}
          onSubmit={handleGuess}
          disabled={submitting}
        />
      )}

      {phase === "result" && lastResult && (
        <RoundResultCard
          result={lastResult}
          onNext={handleNextRound}
          isLastRound={currentRound >= 5}
        />
      )}
    </div>
  );
}
