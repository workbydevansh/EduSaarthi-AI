"use client";

import { useEffect, useState, useTransition } from "react";

import { getWeaknessDashboard } from "@/services/api/weakness-api";
import type { WeaknessDashboardResponse } from "@/types/weakness";
import { env } from "@/utils/env";
import {
  notifyWeaknessRefresh,
  weaknessRefreshEvent,
} from "@/utils/weakness-events";

function formatDateTime(value: string | null) {
  if (!value) {
    return "No activity yet";
  }

  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function WeaknessDashboard() {
  const [dashboard, setDashboard] = useState<WeaknessDashboardResponse["data"] | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    function loadDashboard() {
      startTransition(() => {
        void (async () => {
          try {
            const response = await getWeaknessDashboard(env.demoUserId);
            setDashboard(response.data);
            setErrorMessage(null);
          } catch (error) {
            setErrorMessage(
              error instanceof Error
                ? error.message
                : "Unable to load the weakness dashboard right now.",
            );
          }
        })();
      });
    }

    loadDashboard();

    const handleRefresh = () => {
      loadDashboard();
    };

    window.addEventListener(weaknessRefreshEvent, handleRefresh);

    return () => {
      window.removeEventListener(weaknessRefreshEvent, handleRefresh);
    };
  }, []);

  return (
    <section id="dashboard" className="section-shell mt-10 scroll-mt-28 sm:mt-14">
      <div className="grid gap-6 lg:grid-cols-[0.92fr_1.18fr]">
        <aside className="demo-panel rounded-[36px] px-7 py-8 sm:px-8">
          <div className="mb-5 inline-flex rounded-full bg-rose-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-rose-700">
            Weakness Tracker
          </div>
          <h2
            className="text-3xl leading-tight text-ink sm:text-4xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            See which topics the student struggles with most.
          </h2>
          <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
            Every tutor question and image-based doubt is classified with Gemini, stored in
            MongoDB, and aggregated into weak-topic insights for the dashboard.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <article className="rounded-[24px] border border-ink/8 bg-white/80 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember">
                Questions tracked
              </p>
              <p className="mt-3 text-3xl font-bold text-ink">
                {dashboard?.summary.totalQuestions ?? 0}
              </p>
            </article>
            <article className="rounded-[24px] border border-ink/8 bg-white/80 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember">
                Weak topics
              </p>
              <p className="mt-3 text-3xl font-bold text-ink">
                {dashboard?.summary.trackedTopics ?? 0}
              </p>
            </article>
          </div>

          <div className="mt-5 rounded-[24px] border border-ink/8 bg-white/80 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember">
              Last tracked activity
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {formatDateTime(dashboard?.summary.lastActivityAt ?? null)}
            </p>
          </div>

          <button
            type="button"
            onClick={notifyWeaknessRefresh}
            disabled={isPending}
            className="mt-6 rounded-full border border-ink/10 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-teal/30 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? "Refreshing..." : "Refresh insights"}
          </button>
        </aside>

        <section className="demo-panel rounded-[36px] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/8 px-2 pb-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal">
                Weak Topic Dashboard
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Frequency-based topic tracking with AI-suggested improvements.
              </p>
            </div>
            <div className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-600">
              MongoDB + Gemini
            </div>
          </div>

          {isPending && !dashboard ? (
            <div className="mt-5 rounded-[28px] border border-ink/8 bg-white/75 px-5 py-10 text-sm text-slate-500">
              Loading weakness insights...
            </div>
          ) : null}

          {!isPending && !errorMessage && dashboard && dashboard.weakTopics.length === 0 ? (
            <div className="mt-5 rounded-[28px] border border-dashed border-ink/10 bg-white/75 px-5 py-12 text-center text-sm text-slate-500">
              Ask a tutor question or solve an image-based doubt to start tracking weaknesses.
            </div>
          ) : null}

          {dashboard && dashboard.weakTopics.length > 0 ? (
            <div className="mt-5 space-y-5">
              <div className="grid gap-4">
                {dashboard.weakTopics.map((topic) => (
                  <article
                    key={topic.topic}
                    className="rounded-[28px] border border-ink/8 bg-white/80 p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-xl font-bold text-ink">{topic.topic}</h3>
                        <p className="mt-2 text-sm text-slate-500">
                          Seen {topic.frequency} times | Last seen {formatDateTime(topic.lastSeenAt)}
                        </p>
                      </div>
                      <div className="rounded-full bg-rose-100 px-4 py-2 text-xs font-semibold text-rose-700">
                        Weakness score {topic.frequency}
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {topic.subtopics.map((subtopic) => (
                        <span
                          key={subtopic}
                          className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600"
                        >
                          {subtopic}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 grid gap-4 md:grid-cols-2">
                      <div className="rounded-[24px] border border-ink/8 bg-white/80 p-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember">
                          Sample questions
                        </p>
                        <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
                          {topic.sampleQuestions.map((question) => (
                            <li key={question}>{question}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-[24px] border border-ink/8 bg-white/80 p-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember">
                          Suggested improvements
                        </p>
                        <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
                          {topic.suggestedImprovements.map((improvement) => (
                            <li key={improvement}>{improvement}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {dashboard.suggestedImprovements.length > 0 ? (
                <article className="rounded-[28px] border border-ink/8 bg-white/80 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember">
                    Recommended next actions
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {dashboard.suggestedImprovements.map((improvement) => (
                      <span
                        key={improvement}
                        className="rounded-full border border-ink/8 bg-white px-4 py-2 text-sm text-slate-700"
                      >
                        {improvement}
                      </span>
                    ))}
                  </div>
                </article>
              ) : null}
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
