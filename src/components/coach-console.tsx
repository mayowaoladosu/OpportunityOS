"use client";

import { useState } from "react";
import { starterPrompts } from "@/lib/site-data";

type CoachResponse = {
  reply: string;
  mode: "catalog" | "live";
};

export function CoachConsole() {
  const [prompt, setPrompt] = useState(starterPrompts[0].prompt);
  const [response, setResponse] = useState<CoachResponse | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState("");

  async function runPrompt(nextPrompt: string) {
    setIsPending(true);
    setError("");

    try {
      const result = await fetch("/api/coach", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: nextPrompt }),
      });
      const payload = (await result.json()) as
        | CoachResponse
        | { error?: string };

      if (!result.ok || !("reply" in payload)) {
        const message =
          "error" in payload && payload.error
            ? payload.error
            : "Could not generate an opportunity brief.";

        throw new Error(message);
      }

      setResponse(payload);
    } catch (requestError) {
      const message =
        requestError instanceof Error
          ? requestError.message
          : "The coach could not process this request.";

      setError(message);
    } finally {
      setIsPending(false);
    }
  }

  return (
    <div className="grid gap-6">
      <section className="rounded-[32px] border border-[var(--line)] bg-white/86 p-6 shadow-[var(--card-shadow)]">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
              Opportunity brief
            </p>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              Write the profile, constraints, and target direction. The coach
              will rank the best paths and tell you what to do next.
            </p>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${
              response?.mode === "live"
                ? "bg-[var(--brand-soft)] text-[var(--brand)]"
                : "bg-[var(--accent-soft)] text-[var(--accent)]"
            }`}
          >
            {response?.mode === "live" ? "Live agent" : "Catalog engine"}
          </span>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          {starterPrompts.map((entry) => (
            <button
              key={entry.label}
              type="button"
              onClick={() => setPrompt(entry.prompt)}
              className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--foreground)] transition-colors duration-200 hover:border-[var(--foreground)]"
            >
              {entry.label}
            </button>
          ))}
        </div>

        <form
          className="mt-5 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            void runPrompt(prompt);
          }}
        >
          <textarea
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            className="min-h-52 w-full rounded-[24px] border border-[var(--line)] bg-[var(--surface)] px-4 py-4 text-sm leading-7 text-[var(--foreground)] outline-none transition-colors duration-200 focus:border-[var(--foreground)]"
            placeholder="Describe the profile, location, experience level, target opportunity type, and constraints."
          />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-[var(--muted)]">
              Include geography, education level, work eligibility, and the
              strongest evidence you can point to.
            </p>
            <button
              type="submit"
              disabled={isPending}
              className="inline-flex items-center justify-center rounded-full bg-[var(--foreground)] px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending ? "Generating brief..." : "Generate brief"}
            </button>
          </div>
          {error ? (
            <div className="rounded-[22px] border border-[rgba(184,43,19,0.22)] bg-[rgba(255,237,232,0.82)] px-4 py-3 text-sm text-[rgb(140,39,21)]">
              {error}
            </div>
          ) : null}
        </form>
      </section>

      <section className="rounded-[32px] border border-[var(--line)] bg-[rgba(17,21,31,0.96)] p-6 text-white shadow-[var(--card-shadow)]">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/55">
          Coach response
        </p>
        {response ? (
          <pre className="mt-4 whitespace-pre-wrap font-sans text-sm leading-7 text-white/78">
            {response.reply}
          </pre>
        ) : (
          <div className="mt-4 rounded-[24px] border border-white/10 bg-white/6 p-5 text-sm leading-7 text-white/72">
            No brief yet. Run the coach with a real profile summary and the
            result will be saved into your workspace activity feed.
          </div>
        )}
      </section>
    </div>
  );
}
