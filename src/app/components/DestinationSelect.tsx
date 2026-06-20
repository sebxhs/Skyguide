"use client";

import { useState, useRef, useEffect } from "react";

interface DestinationOption {
  id: string;
  name: string;
  category: string;
}

interface DestinationSelectProps {
  destinations: DestinationOption[];
  value: string;
  onChange: (id: string, name: string) => void;
  placeholder: string;
  label: string;
}

const CATEGORY_ICONS: Record<string, string> = {
  Attraction: "🏛",
  Shopping: "🛍",
  "Sports & Entertainment": "🏟",
  Transit: "✈",
  Education: "🎓",
  Neighborhood: "🏘",
  Park: "🌳",
  Hospital: "🏥",
  Entertainment: "🎭",
  Government: "🏢",
};

export default function DestinationSelect({
  destinations,
  value,
  onChange,
  placeholder,
  label,
}: DestinationSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const wrapperRef = useRef<HTMLDivElement>(null);

  const filtered = destinations.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.category.toLowerCase().includes(search.toLowerCase())
  );

  const grouped = filtered.reduce<Record<string, DestinationOption[]>>(
    (acc, d) => {
      if (!acc[d.category]) acc[d.category] = [];
      acc[d.category].push(d);
      return acc;
    },
    {}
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

  const selectedDest = destinations.find((d) => d.id === value);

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
        {selectedDest ? (
          <span>
            {CATEGORY_ICONS[selectedDest.category] || "📍"}{" "}
            {selectedDest.name}
          </span>
        ) : (
          <span className="text-slate-500">{placeholder}</span>
        )}
        <span className="absolute right-3 top-1/2 translate-y-1 text-slate-400">
          &#9662;
        </span>
      </button>
      {isOpen && (
        <div className="absolute z-50 mt-1 w-full bg-slate-800 border border-slate-600/50 rounded-xl shadow-2xl max-h-72 overflow-hidden">
          <div className="p-2 border-b border-slate-700">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search destinations..."
              className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600/30 rounded-lg text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-1 focus:ring-sky-500/40"
              autoFocus
            />
          </div>
          <div className="overflow-y-auto max-h-56">
            {Object.entries(grouped).map(([category, dests]) => (
              <div key={category}>
                <div className="px-4 py-1.5 text-xs font-semibold text-sky-400 uppercase tracking-wide bg-slate-900/50 sticky top-0">
                  {CATEGORY_ICONS[category] || "📍"} {category}
                </div>
                {dests.map((dest) => (
                  <button
                    key={dest.id}
                    type="button"
                    onClick={() => {
                      onChange(dest.id, dest.name);
                      setIsOpen(false);
                      setSearch("");
                    }}
                    className={`w-full px-4 py-2.5 text-left text-sm hover:bg-sky-600/20 transition-colors ${
                      value === dest.id
                        ? "bg-sky-600/30 text-sky-300"
                        : "text-slate-200"
                    }`}
                  >
                    {dest.name}
                  </button>
                ))}
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="px-4 py-3 text-slate-500 text-sm">
                No destinations found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
