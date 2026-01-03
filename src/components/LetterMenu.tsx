import React from "react";

export default function LetterMenu({ selectedLetter, onSelect }: {  selectedLetter?: string; onSelect: (letter?: string) => void}) {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  return (
    <div className="sticky top-4 flex h-8 rounded-xl overflow-hidden border border-gray-300 bg-white shadow-sm">
      <button
        className={`px-2 text-xs font-semibold border-e
          ${!selectedLetter
            ? "bg-blue-600 text-white"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
        onClick={() => onSelect(undefined)}
      >
        All
      </button>

      {letters.map((letter) => (
        <button
          key={letter}
          className={`px-2 text-xs font-medium border-e last:border-e-0
            ${selectedLetter === letter
              ? "bg-blue-500 text-white"
              : "bg-white text-gray-700 hover:bg-gray-100"}`}
          onClick={() => onSelect(letter)}
        >
          {letter}
        </button>
      ))}
    </div>
  );
}
