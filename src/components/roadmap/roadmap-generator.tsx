"use client";

import { useState, useTransition } from "react";

import { useLanguageMode } from "@/components/layout/language-provider";
import { generateRoadmap } from "@/services/api/roadmap-api";
import type { RoadmapResponse } from "@/types/roadmap";

const starterGoals = [
  "Crack internship interviews",
  "Learn DSA for placements",
  "Master full-stack web development",
  "Build strong aptitude and CS fundamentals",
];

export function RoadmapGenerator() {
  const { languageMode } = useLanguageMode();
  const [goal, setGoal] = useState("");
  const [roadmap, setRoadmap] = useState<RoadmapResponse["data"] | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function submitGoal(rawGoal: string) {
    const cleanedGoal = rawGoal.trim();

    if (!cleanedGoal || isPending) {
      return;
    }

    setErrorMessage(null);
    setRoadmap(null);

    startTransition(() => {
      void (async () => {
        try {
          const response = await generateRoadmap({
            goal: cleanedGoal,
            languageMode,
          });

          setRoadmap(response.data);
          setGoal(cleanedGoal);
        } catch (error) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Unable to generate a roadmap right now.",
          );
        }
      })();
    });
  }

  return (
    <section id="roadmap" className="section-shell mt-10 scroll-mt-28 sm:mt-14">
      <div className="grid gap-6 lg:grid-cols-[0.92fr_1.18fr]">
        <aside className="demo-panel rounded-[36px] px-7 py-8 sm:px-8">
          <div className="mb-5 inline-flex rounded-full bg-emerald-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
            Roadmap Generator
          </div>
          <h2
            className="text-3xl leading-tight text-ink sm:text-4xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Turn a study goal into a structured week-by-week plan.
          </h2>
          <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
            Enter a goal like cracking an internship or learning DSA, and Gemini will generate a
            clean roadmap with weekly focus areas, topics, and recommended resources in the
            selected language mode.
          </p>

          <div className="mt-5 rounded-full border border-ink/8 bg-white/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-600">
            Roadmap mode: {languageMode === "hinglish" ? "Hinglish" : "English"}
          </div>

          <form
            className="mt-8 rounded-[28px] border border-ink/8 bg-white/78 p-5"
            onSubmit={(event) => {
              event.preventDefault();
              submitGoal(goal);
            }}
          >
            <label
              htmlFor="roadmap-goal"
              className="text-xs font-semibold uppercase tracking-[0.18em] text-ember"
            >
              Your learning goal
            </label>
            <textarea
              id="roadmap-goal"
              value={goal}
              onChange={(event) => setGoal(event.target.value)}
              placeholder='Try "crack internship", "learn DSA", or "become placement ready in web development"'
              className="mt-4 min-h-28 w-full resize-none rounded-[22px] border border-ink/8 bg-white/80 px-4 py-4 text-sm text-slate-700 outline-none placeholder:text-slate-400"
            />

            <button
              type="submit"
              disabled={!goal.trim() || isPending}
              className="mt-5 w-full rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending ? "Generating roadmap..." : "Generate Roadmap"}
            </button>
          </form>

          <div className="mt-8 rounded-[28px] border border-ink/8 bg-gradient-to-br from-white to-emerald-50/70 p-5">
            <p className="section-kicker">
              Starter goals
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {starterGoals.map((starterGoal) => (
                <button
                  key={starterGoal}
                  type="button"
                  onClick={() => {
                    setGoal(starterGoal);
                    submitGoal(starterGoal);
                  }}
                  disabled={isPending}
                  className="rounded-full border border-ink/10 bg-white/85 px-4 py-2 text-sm text-slate-700 transition hover:-translate-y-0.5 hover:border-teal/30 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {starterGoal}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <section className="demo-panel rounded-[36px] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/8 px-2 pb-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal">
                Structured Roadmap
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Week-wise plan with topics, resources, and clear outcomes.
              </p>
            </div>
            <div className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-600">
              Gemini JSON output
            </div>
          </div>

          {isPending ? (
            <div className="mt-5 rounded-[28px] border border-ink/8 bg-white/75 px-5 py-10 text-sm text-slate-500">
              Building your roadmap...
            </div>
          ) : null}

          {!isPending && roadmap ? (
            <div className="mt-5 space-y-5">
              <article className="rounded-[28px] border border-ink/8 bg-white/80 p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-2xl font-bold text-ink">{roadmap.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{roadmap.summary}</p>
                  </div>
                  <div className="rounded-full bg-emerald-100 px-4 py-2 text-xs font-semibold text-emerald-700">
                    {roadmap.durationWeeks} weeks
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-ink/8 bg-white/80 px-4 py-3 text-sm text-slate-600">
                  Goal: <span className="font-semibold text-ink">{roadmap.goal}</span>
                </div>
              </article>

              <div className="space-y-4">
                {roadmap.weeks.map((week) => (
                  <article
                    key={`${week.week}-${week.title}`}
                    className="rounded-[28px] border border-ink/8 bg-white/80 p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember">
                          Week {week.week}
                        </p>
                        <h4 className="mt-2 text-xl font-bold text-ink">{week.title}</h4>
                      </div>
                      <div className="rounded-full bg-teal/10 px-4 py-2 text-xs font-semibold text-teal">
                        Outcome focused
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-7 text-slate-600">{week.objective}</p>

                    <div className="mt-5 grid gap-4 md:grid-cols-2">
                      <div className="rounded-[24px] border border-ink/8 bg-white/80 p-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember">
                          Topics
                        </p>
                        <ul className="mt-3 space-y-2 text-sm text-slate-700">
                          {week.topics.map((topic) => (
                            <li key={topic}>{topic}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-[24px] border border-ink/8 bg-white/80 p-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember">
                          Resources
                        </p>
                        <div className="mt-3 space-y-3">
                          {week.resources.map((resource) => (
                            <div
                              key={`${resource.type}-${resource.title}`}
                              className="rounded-2xl border border-ink/8 bg-white px-3 py-3"
                            >
                              <div className="flex items-center justify-between gap-3">
                                <p className="text-sm font-semibold text-ink">{resource.title}</p>
                                <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                                  {resource.type}
                                </span>
                              </div>
                              <p className="mt-2 text-sm leading-6 text-slate-600">
                                {resource.description}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 rounded-[24px] border border-ink/8 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                      <span className="font-semibold">Outcome:</span> {week.outcome}
                    </div>
                  </article>
                ))}
              </div>

              {roadmap.advice.length > 0 ? (
                <article className="rounded-[28px] border border-ink/8 bg-white/80 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember">
                    Extra advice
                  </p>
                  <ul className="mt-4 space-y-2 text-sm leading-7 text-slate-700">
                    {roadmap.advice.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                </article>
              ) : null}

              <div className="rounded-[24px] border border-ink/8 bg-white/70 px-4 py-3 text-xs text-slate-500">
                AI: {roadmap.provider} | Model: {roadmap.model}
              </div>
            </div>
          ) : null}

          {!isPending && !roadmap && !errorMessage ? (
            <div className="mt-5 rounded-[28px] border border-dashed border-ink/10 bg-white/75 px-5 py-12 text-center text-sm text-slate-500">
              Enter a goal to generate a personalized roadmap.
            </div>
          ) : null}

          {errorMessage ? (
            <div className="mt-5 rounded-[24px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {errorMessage}
            </div>
          ) : null}
        </section>
      </div>
    </section>
  );
}
