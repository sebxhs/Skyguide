"use client";

import type { NavigationResult } from "@/lib/router";

const LINE_COLOR_CLASSES: Record<string, string> = {
  expo: "bg-blue-600",
  millennium: "bg-yellow-500",
  canada: "bg-cyan-500",
};

const LINE_TEXT_CLASSES: Record<string, string> = {
  expo: "text-blue-400",
  millennium: "text-yellow-400",
  canada: "text-cyan-400",
};

const LINE_BORDER_CLASSES: Record<string, string> = {
  expo: "border-blue-500/30",
  millennium: "border-yellow-500/30",
  canada: "border-cyan-500/30",
};

interface RouteDisplayProps {
  result: NavigationResult;
}

export default function RouteDisplay({ result }: RouteDisplayProps) {
  let stepNumber = 0;

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="bg-gradient-to-r from-sky-600/20 to-indigo-600/20 border border-sky-500/20 rounded-2xl p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-sky-400 font-medium uppercase tracking-wide">
              Destination
            </p>
            <h2 className="text-2xl font-bold text-white mt-1">
              {result.destination.name}
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              {result.destination.category}
            </p>
          </div>
          <div className="text-right">
            <div className="bg-sky-500/20 rounded-xl px-4 py-2">
              <p className="text-3xl font-bold text-sky-300">
                {result.totalMinutes}
              </p>
              <p className="text-xs text-sky-400 uppercase">min</p>
            </div>
          </div>
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-3">
        {result.segments.map((segment, i) => {
          stepNumber++;
          const isWalk = segment.type === "walk";
          const isTransit = segment.type === "transit";
          const isTransfer = segment.type === "transfer";

          return (
            <div
              key={i}
              className={`rounded-xl border p-4 transition-all ${
                isTransit && segment.line
                  ? `${LINE_BORDER_CLASSES[segment.line]} bg-slate-800/60`
                  : isTransfer
                  ? "border-amber-500/30 bg-amber-900/10"
                  : "border-slate-700/50 bg-slate-800/40"
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    isWalk
                      ? "bg-emerald-600/30 text-emerald-300"
                      : isTransfer
                      ? "bg-amber-600/30 text-amber-300"
                      : segment.line
                      ? `${LINE_COLOR_CLASSES[segment.line]}/30 ${LINE_TEXT_CLASSES[segment.line]}`
                      : "bg-sky-600/30 text-sky-300"
                  }`}
                >
                  {stepNumber}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {isWalk ? "Walk" : isTransfer ? "Transfer" : "Transit"}
                    </span>
                    <span className="text-xs text-slate-600">
                      {segment.minutes} min
                    </span>
                    {isTransit && segment.line && (
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${LINE_COLOR_CLASSES[segment.line]} text-white font-semibold`}
                      >
                        {segment.line === "expo"
                          ? "Expo"
                          : segment.line === "millennium"
                          ? "Millennium"
                          : "Canada"}
                      </span>
                    )}
                  </div>
                  <p className="text-white text-sm mt-1">
                    {segment.description}
                  </p>
                  {isTransit && segment.stops && segment.stops.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {segment.stops.map((stop, j) => (
                        <span
                          key={j}
                          className="text-xs bg-slate-700/50 text-slate-300 px-2 py-0.5 rounded-full"
                        >
                          {stop}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Boarding Tip */}
      <div className="rounded-xl border border-indigo-500/20 bg-indigo-900/10 p-4">
        <div className="flex items-start gap-3">
          <span className="text-lg">🚃</span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-400 mb-1">
              Boarding Tip
            </p>
            <p className="text-sm text-slate-300">
              {result.boardingTip}
            </p>
          </div>
        </div>
      </div>

      {/* Station Exit */}
      <div className="rounded-xl border border-violet-500/20 bg-violet-900/10 p-4">
        <div className="flex items-start gap-3">
          <span className="text-lg">🚪</span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-violet-400 mb-1">
              Recommended Exit
            </p>
            <p className="text-sm text-white font-medium">
              {result.recommendedExit.name}
            </p>
            <p className="text-sm text-slate-400 mt-0.5">
              {result.recommendedExit.description}
            </p>
          </div>
        </div>
      </div>

      {/* Walking Directions */}
      <div className="rounded-xl border border-emerald-500/20 bg-emerald-900/10 p-4">
        <div className="flex items-start gap-3">
          <span className="text-lg">🚶</span>
          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-400 mb-2">
              Final Walk ({result.destination.walkMinutes} min)
            </p>
            <ol className="space-y-2">
              {result.walkingDirections.map((step, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="text-emerald-500 font-bold mt-0.5 flex-shrink-0">
                    {i + 1}.
                  </span>
                  <span className="text-slate-300">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="rounded-xl bg-gradient-to-r from-sky-600/10 to-indigo-600/10 border border-sky-500/10 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-sky-400 mb-1">
          Summary
        </p>
        <p className="text-sm text-slate-200">{result.summary}</p>
      </div>
    </div>
  );
}
