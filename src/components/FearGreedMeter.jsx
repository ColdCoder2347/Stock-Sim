// src/components/FearGreedMeter.jsx
import React from "react";

export default function FearGreedMeter({ score, small = false }) {
  const label =
    score < 20 ? "Extreme Fear" :
    score < 40 ? "Fear" :
    score < 60 ? "Neutral" :
    score < 80 ? "Greed" :
    "Extreme Greed";

  const color =
    score < 20 ? "#ef4444" :
    score < 40 ? "#f87171" :
    score < 60 ? "#d1d5db" :
    score < 80 ? "#4ade80" :
    "#22c55e";

  // size control
  const gaugeWidth = small ? "w-32 h-16" : "w-48 h-24";
  const needleHeight = small ? "h-12" : "h-20";
  const numberSize = small ? "text-lg" : "text-2xl";

  return (
    <div className="bg-gray-900/40 rounded-xl p-3 flex flex-col items-center">
      <h2 className="text-md font-semibold mb-1">Market Fear–Greed</h2>

      {/* Gauge */}
      <div className={`relative ${gaugeWidth} mt-1`}>
        <div className="absolute inset-0 rounded-t-full border-b-4 border-gray-700"></div>

        {/* Needle */}
        <div
          className="absolute origin-bottom"
          style={{
            left: "50%",
            bottom: 0,
            transform: `translateX(-50%) rotate(${(score / 100) * 180 - 90}deg)`
          }}
        >
          <div className={`w-1 ${needleHeight}`} style={{ backgroundColor: color }}></div>
        </div>
      </div>

      <div className={`mt-2 font-bold ${numberSize}`} style={{ color }}>
        {score}
      </div>
      <div className="text-gray-400 text-xs">{label}</div>
    </div>
  );
}
