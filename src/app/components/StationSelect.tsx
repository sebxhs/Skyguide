"use client";

import { useState, useRef, useEffect } from "react";

interface StationSelectProps {
  stations: string[];
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
}

export default function StationSelect({
  stations,
  value,
  onChange,
  placeholder,
  label,
}: StationSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const wrapperRef = useRef<HTMLDivElement>(null);

  const filtered = stations.filter((s) =>
    s.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={wrapperRef} className="relative">
      <label className="block text-sm font-medium text-slate-300 mb-1.5">
        {label}
      </label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 bg-slate-800/80 border border-slate-600/50 rounded-xl text-left text-white hover:border-sky-500/50 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500/40"
      >
        {value || (
          <span className="text-slate-500">{placeholder}</span>
        )}
        <span className="absolute right-3 top-1/2 translate-y-1 text-slate-400">
          &#9662;
        </span>
      </button>
      {isOpen && (
        <div className="absolute z-50 mt-1 w-full bg-slate-800 border border-slate-600/50 rounded-xl shadow-2xl max-h-64 overflow-hidden">
          <div className="p-2 border-b border-slate-700">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search stations..."
              className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600/30 rounded-lg text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-1 focus:ring-sky-500/40"
              autoFocus
            />
          </div>
          <div className="overflow-y-auto max-h-48">
            {filtered.map((station) => (
              <button
                key={station}
                type="button"
                onClick={() => {
                  onChange(station);
                  setIsOpen(false);
                  setSearch("");
                }}
                className={`w-full px-4 py-2.5 text-left text-sm hover:bg-sky-600/20 transition-colors ${
                  value === station
                    ? "bg-sky-600/30 text-sky-300"
                    : "text-slate-200"
                }`}
              >
                {station}
              </button>
            ))}
            {filtered.length === 0 && (
              <div className="px-4 py-3 text-slate-500 text-sm">
                No stations found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
