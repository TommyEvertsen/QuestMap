"use client";

import { useState } from "react";

export const markerTypes = [
  { id: "quest", label: "Quest", color: "#1f6f50", symbol: "Q" },
  { id: "treasure", label: "Treasure", color: "#c79618", symbol: "$" },
  { id: "danger", label: "Danger", color: "#d9534f", symbol: "!" },
  { id: "location", label: "Location", color: "#3977b8", symbol: "L" },
];

export default function MarkerMenu({ selectedMarker, onSelectMarker }) {
  const [isOpen, setIsOpen] = useState(false);
  const selectedMarkerType = markerTypes.find(
    (marker) => marker.id === selectedMarker,
  );

  return (
    <div>
      {!isOpen && (
        <button
          type="button"
          className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-treasure-gold bg-forest-green px-4 py-3 text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-map-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-treasure-gold"
          onClick={() => setIsOpen(true)}
          aria-expanded={false}
          aria-controls="marker-menu-options"
        >
          <span
            className="quest-marker-badge"
            style={{ "--marker-color": selectedMarkerType.color }}
            aria-hidden="true"
          >
            <span>{selectedMarkerType.symbol}</span>
          </span>
          <span className="text-left">
            <span className="block font-semibold">Select marker</span>
            <span className="block text-xs text-parchment">
              Selected: {selectedMarkerType.label}
            </span>
          </span>
          <span className="ml-1 text-2xl leading-none" aria-hidden="true">
            +
          </span>
        </button>
      )}
      {isOpen && (
        <div
          id="marker-menu-options"
          className="max-h-[70dvh] w-[260px] max-w-[calc(100vw-32px)] overflow-y-auto rounded-2xl border border-treasure-gold bg-parchment p-3 text-map-navy shadow-2xl sm:max-h-none sm:overflow-visible"
        >
          <div className="mb-3 flex items-start justify-between gap-3 border-b border-forest-green/20 px-1 pb-3">
            <div>
              <p className="font-rowdies text-lg text-forest-green">
                Choose a marker
              </p>
              <p className="text-xs text-map-navy/70">
                Select one, then click the map
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close marker menu"
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-map-navy/70 transition hover:bg-forest-green/10 hover:text-forest-green focus-visible:outline-2 focus-visible:outline-forest-green"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className="h-4 w-4"
              >
                <path
                  d="m5 5 10 10M15 5 5 15"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
          <div className="flex flex-col gap-1.5">
            {markerTypes.map((marker) => (
              <button
                key={marker.id}
                type="button"
                onClick={() => onSelectMarker(marker.id)}
                aria-pressed={selectedMarker === marker.id}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border px-2 py-2 text-left transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-forest-green ${
                  selectedMarker === marker.id
                    ? "border-forest-green bg-white font-semibold shadow-sm"
                    : "border-transparent hover:border-forest-green/20 hover:bg-white/70"
                }`}
              >
                <span
                  className="quest-marker-badge"
                  style={{ "--marker-color": marker.color }}
                  aria-hidden="true"
                >
                  <span>{marker.symbol}</span>
                </span>
                <span>{marker.label}</span>
                {selectedMarker === marker.id && (
                  <span className="ml-auto rounded-full bg-forest-green px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
                    Selected
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
