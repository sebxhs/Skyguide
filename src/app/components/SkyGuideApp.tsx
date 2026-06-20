"use client";

import { useState, useEffect, useCallback } from "react";
import StationSelect from "./StationSelect";
import DestinationSelect from "./DestinationSelect";
import RouteDisplay from "./RouteDisplay";
import type { NavigationResult } from "@/lib/router";

interface DestinationOption {
  id: string;
  name: string;
  category: string;
}

export default function SkyGuideApp() {
  const [stations, setStations] = useState<string[]>([]);
  const [destinations, setDestinations] = useState<DestinationOption[]>([]);
  const [fromStation, setFromStation] = useState("");
  const [toDestId, setToDestId] = useState("");
  const [toDestName, setToDestName] = useState("");
  const [result, setResult] = useState<NavigationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadData() {
      const [stationsRes, destsRes] = await Promise.all([
        fetch("/api/navigate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "stations" }),
        }),
        fetch("/api/navigate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "destinations" }),
        }),
      ]);
      const stationsData = await stationsRes.json();
      const destsData = await destsRes.json();
      setStations(stationsData.stations);
      setDestinations(destsData.destinations);
    }
    loadData();
  }, []);

  const handleNavigate = useCallback(async () => {
    if (!fromStation || !toDestId) return;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/navigate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "navigate",
          from: fromStation,
          to: toDestName,
        }),
      });
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setResult(data.route);
      }
    } catch {
      setError("Failed to get navigation. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [fromStation, toDestId, toDestName]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Hero Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-sky-600/10 via-transparent to-transparent" />
        <div className="relative max-w-lg mx-auto px-4 pt-8 pb-4 text-center">
          <div className="inline-flex items-center gap-2 bg-sky-500/10 border border-sky-500/20 rounded-full px-4 py-1.5 mb-4">
            <div className="w-2 h-2 bg-sky-400 rounded-full animate-pulse" />
            <span className="text-xs font-medium text-sky-400 uppercase tracking-wider">
              Vancouver Transit Navigator
            </span>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-sky-200 to-sky-400 bg-clip-text text-transparent">
            SkyGuide
          </h1>
          <p className="text-slate-400 text-sm mt-2 max-w-sm mx-auto">
            Door-to-door transit navigation with last-mile walking directions
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-lg mx-auto px-4 pb-12">
        {/* Navigation Form */}
        <div className="bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-5 mb-6 shadow-xl">
          <div className="space-y-4">
            <StationSelect
              stations={stations}
              value={fromStation}
              onChange={setFromStation}
              placeholder="Choose your starting station"
              label="From Station"
            />
            <DestinationSelect
              destinations={destinations}
              value={toDestId}
              onChange={(id, name) => {
                setToDestId(id);
                setToDestName(name);
              }}
              placeholder="Where are you going?"
              label="Destination"
            />
            <button
              onClick={handleNavigate}
              disabled={!fromStation || !toDestId || loading}
              className="w-full py-3.5 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 disabled:from-slate-700 disabled:to-slate-700 disabled:text-slate-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-sky-600/20 disabled:shadow-none focus:outline-none focus:ring-2 focus:ring-sky-500/40"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="animate-spin h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Planning route...
                </span>
              ) : (
                "Get Directions"
              )}
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-4 mb-6 animate-in fade-in duration-300">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {/* Route Result */}
        {result && <RouteDisplay result={result} />}

        {/* Empty State */}
        {!result && !error && !loading && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4 opacity-30">🚄</div>
            <p className="text-slate-500 text-sm">
              Select your station and destination to get started
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <QuickLink
                icon="🏟"
                label="BC Place"
                onClick={() => {
                  setToDestId("bc-place");
                  setToDestName("BC Place Stadium");
                }}
              />
              <QuickLink
                icon="✈"
                label="YVR Airport"
                onClick={() => {
                  setToDestId("yvr");
                  setToDestName("Vancouver International Airport (YVR)");
                }}
              />
              <QuickLink
                icon="🛍"
                label="Metrotown"
                onClick={() => {
                  setToDestId("metrotown-mall");
                  setToDestName("Metropolis at Metrotown");
                }}
              />
              <QuickLink
                icon="🏛"
                label="Science World"
                onClick={() => {
                  setToDestId("science-world");
                  setToDestName("Science World");
                }}
              />
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/50 py-6">
        <div className="max-w-lg mx-auto px-4 text-center">
          <p className="text-xs text-slate-600">
            SkyGuide — Vancouver SkyTrain Navigation Assistant
          </p>
          <p className="text-xs text-slate-700 mt-1">
            Station data based on TransLink SkyTrain network
          </p>
        </div>
      </footer>
    </div>
  );
}

function QuickLink({
  icon,
  label,
  onClick,
}: {
  icon: string;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 bg-slate-800/50 border border-slate-700/30 rounded-xl px-3 py-2.5 text-sm text-slate-400 hover:text-white hover:bg-slate-800 hover:border-slate-600/50 transition-all"
    >
      <span>{icon}</span>
      <span>{label}</span>
    </button>
  );
}
