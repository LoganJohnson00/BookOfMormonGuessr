import { useRef, useEffect } from "react";
import type { VerseResponse } from "../types";

interface Props {
  verse: VerseResponse;
}

export default function ScriptureDisplay({ verse }: Props) {
  const targetRef = useRef<HTMLSpanElement>(null);

  const scrollToTarget = () => {
    targetRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  useEffect(() => {
    const timer = setTimeout(scrollToTarget, 100);
    return () => clearTimeout(timer);
  }, [verse]);

  return (
    <div className="relative">
      <div className="bg-white rounded-xl border border-border p-6 sm:p-8 max-h-[50vh] overflow-y-auto shadow-sm">
        <div className="max-w-2xl mx-auto font-serif text-lg leading-relaxed">
          {verse.contextBefore.map((v, i) => (
            <span key={`before-${i}`} className="text-ink-muted/60">
              {v.text}{" "}
            </span>
          ))}

          <span
            ref={targetRef}
            className="text-ink font-bold bg-gold/10 px-1 rounded"
          >
            {verse.targetText}
          </span>

          {verse.contextAfter.map((v, i) => (
            <span key={`after-${i}`} className="text-ink-muted/60">
              {" "}
              {v.text}
            </span>
          ))}
        </div>
      </div>

      <button
        onClick={scrollToTarget}
        className="absolute bottom-3 right-3 bg-ink text-parchment text-xs font-medium px-3 py-1.5 rounded-full hover:bg-ink-light transition-colors cursor-pointer"
      >
        Refocus
      </button>
    </div>
  );
}
