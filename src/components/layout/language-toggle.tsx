"use client";

import type { LanguageMode } from "@/types/language";
import { cn } from "@/utils/cn";

import { useLanguageMode } from "./language-provider";

const languageOptions: Array<{
  label: string;
  value: LanguageMode;
}> = [
  {
    label: "English",
    value: "english",
  },
  {
    label: "Hinglish",
    value: "hinglish",
  },
];

export function LanguageToggle() {
  const { languageMode, setLanguageMode } = useLanguageMode();

  return (
    <div className="flex items-center gap-2 rounded-full border border-ink/8 bg-white/80 p-1">
      {languageOptions.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => setLanguageMode(option.value)}
          className={cn(
            "rounded-full px-4 py-2 text-xs font-semibold transition",
            languageMode === option.value
              ? "bg-ink text-white"
              : "text-slate-600 hover:bg-slate-100",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

