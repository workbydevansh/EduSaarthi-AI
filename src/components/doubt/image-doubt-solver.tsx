"use client";

import { useEffect, useState, useTransition } from "react";

import { solveImageDoubt } from "@/services/api/doubt-api";
import type { ImageSolveResponse } from "@/types/doubt";
import { env } from "@/utils/env";
import { notifyWeaknessRefresh } from "@/utils/weakness-events";
import { useLanguageMode } from "@/components/layout/language-provider";

const acceptedFormats = "image/png,image/jpeg,image/jpg,image/webp";

export function ImageDoubtSolver() {
  const { languageMode } = useLanguageMode();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [result, setResult] = useState<ImageSolveResponse["data"] | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (!selectedFile) {
      setPreviewUrl(null);
      return;
    }

    const nextPreviewUrl = URL.createObjectURL(selectedFile);
    setPreviewUrl(nextPreviewUrl);

    return () => {
      URL.revokeObjectURL(nextPreviewUrl);
    };
  }, [selectedFile]);

  function submitImage() {
    if (!selectedFile || isPending) {
      return;
    }

    setErrorMessage(null);
    setResult(null);

    startTransition(() => {
      void (async () => {
        try {
          const response = await solveImageDoubt({
            file: selectedFile,
            languageMode,
            userId: env.demoUserId,
          });

          setResult(response.data);
          notifyWeaknessRefresh();
        } catch (error) {
          setResult(null);
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Unable to solve the image-based doubt right now.",
          );
        }
      })();
    });
  }

  return (
    <section id="doubt-solver" className="section-shell mt-10 scroll-mt-28 sm:mt-14">
      <div className="grid gap-6 lg:grid-cols-[0.92fr_1.18fr]">
        <aside className="demo-panel rounded-[36px] px-7 py-8 sm:px-8">
          <div className="mb-5 inline-flex rounded-full bg-amber-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-700">
            Image Doubt Solver
          </div>
          <h2
            className="text-3xl leading-tight text-ink sm:text-4xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Upload a question image. Get OCR plus a step-by-step teacher solution.
          </h2>
          <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
            The backend extracts text using OCR, then sends the detected problem to Gemini with a
            teacher-style solving prompt in the selected language mode.
          </p>

          <div className="mt-5 rounded-full border border-ink/8 bg-white/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-600">
            Solution mode: {languageMode === "hinglish" ? "Hinglish" : "English"}
          </div>

          <div className="mt-8 rounded-[28px] border border-ink/8 bg-white/76 p-5">
            <p className="section-kicker">
              Flow
            </p>
            <ol className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
              <li>Upload a clear screenshot or photo of the problem.</li>
              <li>OCR extracts the text from the image.</li>
              <li>Gemini solves the extracted problem step by step.</li>
              <li>The app returns both OCR text and the final explanation.</li>
            </ol>
          </div>

          <div className="mt-8 rounded-[28px] border border-dashed border-ink/10 bg-gradient-to-br from-white to-orange-50/70 p-5">
            <label
              htmlFor="doubt-image"
              className="flex cursor-pointer flex-col items-center justify-center rounded-[24px] border border-ink/8 bg-white/85 px-6 py-10 text-center transition hover:-translate-y-0.5 hover:border-teal/30 hover:bg-white"
            >
              <span className="text-sm font-semibold text-ink">
                Choose question image
              </span>
              <span className="mt-2 text-sm text-slate-500">
                JPG, PNG, or WEBP up to 8MB
              </span>
            </label>
            <input
              id="doubt-image"
              type="file"
              accept={acceptedFormats}
              className="sr-only"
              onChange={(event) => {
                const nextFile = event.target.files?.[0] ?? null;
                setSelectedFile(nextFile);
                setResult(null);
                setErrorMessage(null);
              }}
            />

            {selectedFile ? (
              <div className="mt-4 rounded-2xl border border-ink/8 bg-white/80 px-4 py-3 text-sm text-slate-600">
                Selected: <span className="font-semibold text-ink">{selectedFile.name}</span>
              </div>
            ) : null}

            <button
              type="button"
              onClick={submitImage}
              disabled={!selectedFile || isPending}
              className="mt-5 w-full rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending ? "Solving..." : "Solve From Image"}
            </button>
          </div>
        </aside>

        <section className="demo-panel rounded-[36px] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/8 px-2 pb-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal">
                OCR + Gemini Result
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Preview the upload, extracted text, and the final teacher-style solution.
              </p>
            </div>
            <div className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-600">
              Tesseract + Gemini
            </div>
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="rounded-[28px] border border-ink/8 bg-white/80 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember">
                Uploaded image
              </p>
              <div className="mt-4 flex min-h-[260px] items-center justify-center overflow-hidden rounded-[24px] bg-slate-100">
                {previewUrl ? (
                  <img
                    src={previewUrl}
                    alt="Uploaded doubt"
                    className="h-full max-h-[360px] w-full object-contain"
                  />
                ) : (
                  <p className="px-6 text-center text-sm text-slate-500">
                    Upload a problem image to see the preview here.
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-5">
              <article className="rounded-[28px] border border-ink/8 bg-white/80 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember">
                  OCR extracted text
                </p>
                <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-700">
                  {result?.extractedText ?? "No OCR output yet."}
                </p>
              </article>

              <article className="rounded-[28px] border border-ink/8 bg-white/80 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember">
                    Step-by-step solution
                  </p>
                  {result ? (
                    <div className="rounded-full bg-teal/10 px-3 py-1 text-xs font-semibold text-teal">
                      OCR {Math.round(result.ocrConfidence)}%
                    </div>
                  ) : null}
                </div>
                <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-700">
                  {result?.solution ?? "Gemini's solution will appear here after upload."}
                </p>
              </article>

              {result ? (
                <div className="rounded-[24px] border border-ink/8 bg-white/70 px-4 py-3 text-xs text-slate-500">
                  OCR: {result.ocrProvider} | AI: {result.aiProvider} | Model: {result.model}
                </div>
              ) : null}

              {errorMessage ? (
                <div className="rounded-[24px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {errorMessage}
                </div>
              ) : null}
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
