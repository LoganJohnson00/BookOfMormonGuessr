import type {
  NewGameResponse,
  GuessRequest,
  GuessResponse,
  StructureResponse,
  VerseResponse,
} from "./types";

const BASE = `${import.meta.env.VITE_API_URL ?? ""}/api`;

export async function fetchStructure(): Promise<StructureResponse> {
  const res = await fetch(`${BASE}/structure`);
  return res.json();
}

export async function startNewGame(): Promise<NewGameResponse> {
  const res = await fetch(`${BASE}/game/new`, { method: "POST" });
  return res.json();
}

export async function fetchRound(
  gameId: string,
  round: number
): Promise<VerseResponse> {
  const res = await fetch(`${BASE}/game/${gameId}/round/${round}`);
  return res.json();
}

export async function submitGuess(
  gameId: string,
  guess: GuessRequest
): Promise<GuessResponse> {
  const res = await fetch(`${BASE}/game/${gameId}/guess`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(guess),
  });
  return res.json();
}
