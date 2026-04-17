"use client";

import { useEffect, useRef, useState, useTransition } from "react";

import { useLanguageMode } from "@/components/layout/language-provider";
import { MessageBubble } from "@/components/tutor/message-bubble";
import { sendTutorMessage } from "@/services/api/tutor-api";
import type { TutorChatMessage, TutorHistoryMessage } from "@/types/tutor";
import { env } from "@/utils/env";
import { notifyWeaknessRefresh } from "@/utils/weakness-events";

const starterPrompts = [
  "Explain photosynthesis like a teacher with a simple example.",
  "What is Newton's second law? Explain for class 8.",
  "Explain fractions with daily life examples.",
  "Give me 3 interview questions on recursion.",
];

const coachNotes = [
  "Teacher-style explanation",
  "Short and clear language",
  "Hinglish mode supported",
];

function createMessage(
  role: TutorChatMessage["role"],
  content: string,
  isError = false,
): TutorChatMessage {
  return {
    id: crypto.randomUUID(),
    role,
    content,
    isError,
  };
}

function buildHistory(messages: TutorChatMessage[]): TutorHistoryMessage[] {
  return messages
    .filter((message) => !message.isError)
    .slice(-10)
    .map(({ role, content }) => ({ role, content }));
}

const welcomeMessage: TutorChatMessage = {
  id: "assistant-welcome",
  role: "assistant",
  content:
    "Namaste! Ask me any study question and I will explain it simply, like a friendly teacher.",
};

function buildFriendlyTutorErrorMessage(error: unknown) {
  const message = error instanceof Error ? error.message : "";
  const normalizedMessage = message.toLowerCase();

  if (
    normalizedMessage.includes("quota") ||
    normalizedMessage.includes("resource_exhausted") ||
    normalizedMessage.includes("wait about 30 seconds")
  ) {
    return "Gemini free tier is temporarily full. Please wait about 30 seconds and send your question again.";
  }

  if (
    normalizedMessage.includes("high demand") ||
    normalizedMessage.includes("unavailable")
  ) {
    return "Gemini is seeing high demand right now. Please try your question again in a few seconds.";
  }

  if (
    normalizedMessage.includes("could not connect to the server") ||
    normalizedMessage.includes("failed to fetch")
  ) {
    return "I couldn't reach the backend right now. Please make sure the local server is still running.";
  }

  return "I couldn't answer that right now. Please try again in a moment.";
}

export function TutorChat() {
  const { languageMode } = useLanguageMode();
  const [messages, setMessages] = useState<TutorChatMessage[]>([welcomeMessage]);
  const [draft, setDraft] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeModel, setActiveModel] = useState<string | null>(null);
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isPending]);

  function submitMessage(rawMessage: string) {
    const message = rawMessage.trim();

    if (!message || isPending) {
      return;
    }

    const userMessage = createMessage("user", message);
    const history = buildHistory(messages);

    setMessages((currentMessages) => [...currentMessages, userMessage]);
    setDraft("");
    setErrorMessage(null);

    startTransition(() => {
      void (async () => {
        try {
          const response = await sendTutorMessage({
            message,
            history,
            userId: env.demoUserId,
            languageMode,
          });

          setActiveModel(response.data.model);
          setActiveTool(response.data.agent?.selectedTool ?? null);
          setMessages((currentMessages) => [
            ...currentMessages,
            createMessage("assistant", response.data.reply),
          ]);
          notifyWeaknessRefresh();
        } catch (error) {
          const friendlyMessage = buildFriendlyTutorErrorMessage(error);

          setErrorMessage(friendlyMessage);
          setMessages((currentMessages) => [
            ...currentMessages,
            createMessage("assistant", friendlyMessage, true),
          ]);
        }
      })();
    });
  }

  return (
    <section id="tutor" className="section-shell mt-10 scroll-mt-28 sm:mt-14">
      <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
        <aside className="demo-panel overflow-hidden rounded-[36px] px-7 py-8 sm:px-8">
          <div className="mb-5 inline-flex rounded-full bg-teal/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-teal">
            AI Tutor
          </div>
          <h2
            className="text-4xl leading-tight text-ink sm:text-[2.8rem]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            A chat-first teaching experience that feels ready for demo day.
          </h2>
          <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-[15px]">
            The tutor is the product centerpiece: fast answers, clean interaction patterns, and a
            language-aware explanation style that feels polished enough for a live demo.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {coachNotes.map((note) => (
              <span
                key={note}
                className="rounded-full border border-ink/8 bg-white/80 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-600"
              >
                {note}
              </span>
            ))}
          </div>

          <div className="mt-8 rounded-[28px] border border-ink/8 bg-white/76 p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="section-kicker">Session Mode</p>
              <div className="rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600">
                {languageMode === "hinglish" ? "Hinglish" : "English"}
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              The tutor follows the top-bar language toggle and adapts responses without the user
              needing to repeat language preferences in every message.
            </p>
          </div>

          <div className="mt-8 rounded-[28px] border border-ink/8 bg-gradient-to-br from-white to-orange-50/70 p-5">
            <p className="section-kicker">Try These Prompts</p>
            <div className="mt-4 flex flex-col gap-3">
              {starterPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => submitMessage(prompt)}
                  disabled={isPending}
                  className="rounded-[22px] border border-ink/8 bg-white/85 px-4 py-3 text-left text-sm leading-6 text-slate-700 transition hover:-translate-y-0.5 hover:border-teal/30 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <section className="demo-panel relative overflow-hidden rounded-[36px] p-4 sm:p-5">
          <div className="absolute inset-x-14 top-0 h-px bg-gradient-to-r from-transparent via-teal/35 to-transparent" />

          <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_260px]">
            <div className="relative flex min-h-[720px] flex-col overflow-hidden rounded-[32px] border border-ink/8 bg-[#fcfaf5]">
              <div className="flex items-center gap-2 border-b border-ink/8 px-5 py-4">
                <span className="h-3 w-3 rounded-full bg-rose-300" />
                <span className="h-3 w-3 rounded-full bg-amber-300" />
                <span className="h-3 w-3 rounded-full bg-emerald-300" />
                <div className="ml-3 rounded-full bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                  tutor.workspace
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/8 bg-white/72 px-5 py-4">
                <div>
                  <p className="section-kicker">Live Tutor Chat</p>
                  <p className="mt-2 text-sm text-slate-500">
                    Switch the top toggle anytime to move between English and Hinglish.
                  </p>
                </div>
                <div className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-600">
                  {activeModel ? `Powered by ${activeModel}` : "Gemini-ready"}
                </div>
              </div>

              <div className="chat-scroll flex-1 space-y-5 overflow-y-auto px-5 py-6">
                {messages.map((message) => (
                  <MessageBubble key={message.id} message={message} />
                ))}

                {isPending ? (
                  <div className="flex items-center gap-3 fade-up">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-teal text-xs font-bold uppercase tracking-[0.14em] text-white">
                      AI
                    </div>
                    <div className="rounded-[28px] border border-ink/8 bg-white/90 px-4 py-4 text-sm text-slate-500 shadow-sm">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-teal/60 pulse-soft" />
                        <span className="h-2 w-2 rounded-full bg-teal/60 pulse-soft [animation-delay:180ms]" />
                        <span className="h-2 w-2 rounded-full bg-teal/60 pulse-soft [animation-delay:360ms]" />
                        <span className="ml-2">AI Tutor is thinking...</span>
                      </div>
                    </div>
                  </div>
                ) : null}

                <div ref={endRef} />
              </div>

              <form
                className="border-t border-ink/8 bg-white/82 px-4 py-4 backdrop-blur"
                onSubmit={(event) => {
                  event.preventDefault();
                  submitMessage(draft);
                }}
              >
                <label className="sr-only" htmlFor="tutor-question">
                  Ask your question
                </label>
                <div className="rounded-[30px] border border-ink/8 bg-[#fffdf9] p-3 shadow-[0_12px_30px_rgba(20,33,61,0.05)]">
                  <textarea
                    id="tutor-question"
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && !event.shiftKey) {
                        event.preventDefault();
                        submitMessage(draft);
                      }
                    }}
                    placeholder={`Ask ${env.appName} something like "Explain gravity with an example"`}
                    className="min-h-28 w-full resize-none rounded-[22px] border border-transparent bg-transparent px-3 py-3 text-sm text-slate-700 outline-none placeholder:text-slate-400"
                  />

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-2 pb-1">
                    <p className="text-xs text-slate-500">
                      Enter to send. Shift + Enter for a new line.
                    </p>
                    <button
                      type="submit"
                      disabled={isPending || !draft.trim()}
                      className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isPending ? "Thinking..." : "Send Message"}
                    </button>
                  </div>
                </div>
              </form>
            </div>

            <aside className="space-y-4">
              <div className="rounded-[30px] border border-ink/8 bg-white/80 p-5">
                <p className="section-kicker">Design Notes</p>
                <h3 className="mt-3 text-lg font-bold text-ink">Built to feel familiar</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  The chat canvas is intentionally modeled after modern AI products so judges can
                  understand the value instantly.
                </p>
              </div>

              <div className="rounded-[30px] border border-ink/8 bg-white/80 p-5">
                <p className="section-kicker">Current Mode</p>
                <p className="mt-3 text-lg font-bold text-ink">
                  {languageMode === "hinglish" ? "Hinglish explanations" : "English explanations"}
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Use the header toggle to switch language output across the whole product.
                </p>
                {activeTool ? (
                  <div className="mt-4 rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
                    Agent used: {activeTool.replaceAll("_", " ")}
                  </div>
                ) : null}
              </div>

              <div className="rounded-[30px] border border-ink/8 bg-gradient-to-br from-teal/10 via-white to-orange-50 p-5">
                <p className="section-kicker">Demo Hook</p>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  Ask a tutor question, then jump to the weakness dashboard below to show how the
                  system remembers and organizes student struggles.
                </p>
              </div>
            </aside>
          </div>

          {errorMessage ? (
            <p className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {errorMessage}
            </p>
          ) : null}
        </section>
      </div>
    </section>
  );
}
