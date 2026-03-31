export interface ContextVerse {
  reference: string;
  text: string;
}

export interface VerseResponse {
  round: number;
  targetReference: string;
  targetText: string;
  absoluteIndex: number;
  contextBefore: ContextVerse[];
  contextAfter: ContextVerse[];
}

export interface NewGameResponse {
  gameId: string;
  firstVerse: VerseResponse;
}

export interface GuessRequest {
  book: string;
  chapter: number;
  verse: number;
  actualAbsoluteIndex: number;
}

export interface GuessResponse {
  distance: number;
  score: number;
  actualReference: string;
  guessReference: string;
  guessAbsoluteIndex: number;
  actualAbsoluteIndex: number;
}

export interface ChapterInfo {
  number: number;
  verseCount: number;
}

export interface BookInfo {
  name: string;
  chapters: ChapterInfo[];
}

export interface StructureResponse {
  books: BookInfo[];
}

export interface RoundResult {
  round: number;
  score: number;
  distance: number;
  actualReference: string;
  guessReference: string;
}
