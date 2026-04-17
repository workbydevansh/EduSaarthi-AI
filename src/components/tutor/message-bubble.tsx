import type { TutorChatMessage } from "@/types/tutor";
import { cn } from "@/utils/cn";

type MessageBubbleProps = {
  message: TutorChatMessage;
};

export function MessageBubble({ message }: MessageBubbleProps) {
  const isAssistant = message.role === "assistant";

  return (
    <div
      className={cn(
        "flex gap-3 fade-up",
        isAssistant ? "justify-start" : "justify-end",
      )}
    >
      {isAssistant ? (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-teal text-xs font-bold uppercase tracking-[0.14em] text-white shadow-md">
          AI
        </div>
      ) : null}

      <article
        className={cn(
          "max-w-[88%] rounded-[28px] px-4 py-4 shadow-sm sm:max-w-[78%]",
          isAssistant &&
            "border border-ink/8 bg-white/90 text-slate-700 shadow-[0_16px_40px_rgba(20,33,61,0.07)]",
          !isAssistant &&
            "bg-gradient-to-br from-ink via-slate-800 to-slate-900 text-white shadow-[0_18px_40px_rgba(20,33,61,0.18)]",
          message.isError && "border-red-200 bg-red-50 text-red-700",
        )}
      >
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] opacity-70">
          {isAssistant ? "AI Tutor" : "You"}
        </p>
        <p className="whitespace-pre-wrap text-sm leading-7 sm:text-[15px]">
          {message.content}
        </p>
      </article>

      {!isAssistant ? (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-ink text-xs font-bold uppercase tracking-[0.14em] text-white shadow-md">
          You
        </div>
      ) : null}
    </div>
  );
}
