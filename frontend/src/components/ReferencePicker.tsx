import { useState, useEffect } from "react";
import type { StructureResponse } from "../types";

interface Props {
  structure: StructureResponse;
  onSubmit: (book: string, chapter: number, verse: number) => void;
  disabled: boolean;
}

export default function ReferencePicker({
  structure,
  onSubmit,
  disabled,
}: Props) {
  const [selectedBook, setSelectedBook] = useState("");
  const [selectedChapter, setSelectedChapter] = useState(0);
  const [selectedVerse, setSelectedVerse] = useState(0);

  const book = structure.books.find((b) => b.name === selectedBook);
  const chapter = book?.chapters.find((c) => c.number === selectedChapter);

  useEffect(() => {
    setSelectedChapter(0);
    setSelectedVerse(0);
  }, [selectedBook]);

  useEffect(() => {
    setSelectedVerse(0);
  }, [selectedChapter]);

  const canSubmit =
    selectedBook && selectedChapter > 0 && selectedVerse > 0 && !disabled;

  const handleSubmit = () => {
    if (canSubmit) {
      onSubmit(selectedBook, selectedChapter, selectedVerse);
    }
  };

  const selectClass =
    "appearance-none bg-white border border-border rounded-lg px-4 py-3 text-ink font-sans text-sm font-medium focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all cursor-pointer hover:border-ink-muted";

  return (
    <div className="bg-parchment-dark rounded-xl border border-border p-5 sm:p-6">
      <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-ink-muted mb-4">
        Your Guess
      </h3>

      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        {/* Book */}
        <select
          value={selectedBook}
          onChange={(e) => setSelectedBook(e.target.value)}
          disabled={disabled}
          className={`${selectClass} flex-1 min-w-0`}
        >
          <option value="">Book</option>
          {structure.books.map((b) => (
            <option key={b.name} value={b.name}>
              {b.name}
            </option>
          ))}
        </select>

        {/* Chapter */}
        <select
          value={selectedChapter || ""}
          onChange={(e) => setSelectedChapter(Number(e.target.value))}
          disabled={!selectedBook || disabled}
          className={`${selectClass} w-full sm:w-32`}
        >
          <option value="">Ch.</option>
          {book?.chapters.map((c) => (
            <option key={c.number} value={c.number}>
              {c.number}
            </option>
          ))}
        </select>

        {/* Verse */}
        <select
          value={selectedVerse || ""}
          onChange={(e) => setSelectedVerse(Number(e.target.value))}
          disabled={!selectedChapter || disabled}
          className={`${selectClass} w-full sm:w-28`}
        >
          <option value="">Vs.</option>
          {chapter &&
            Array.from({ length: chapter.verseCount }, (_, i) => i + 1).map(
              (v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              )
            )}
        </select>
      </div>

      <button
        onClick={handleSubmit}
        disabled={!canSubmit}
        className="w-full bg-ink text-parchment font-semibold py-3 rounded-lg hover:bg-ink-light disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
      >
        Submit Guess
      </button>
    </div>
  );
}
