// src/components/MarketIndexChart.jsx
import React from "react";

export default function MarketIndexChart({ data = [] }) {
  if (!Array.isArray(data) || data.length < 2) return null;

  const width = 420;
  const height = 90;

  const values = data.map((p) => p.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const points = data
    .slice(-200)
    .map((p, i, arr) => {
      const x = (i / (arr.length - 1)) * width;
      const y = height - ((p.value - min) / range) * height;
      return `${x},${y}`;
    })
    .join(" ");

  const rising = values[values.length - 1] >= values[values.length - 2];

  return (
    <div className="bg-gray-900/40 rounded-xl p-3 mb-4">
      <div className="text-sm text-gray-400">Market Index</div>

      <svg width={width} height={height}>
        <polyline
          fill="none"
          strokeWidth="2"
          stroke={rising ? "#4ade80" : "#f87171"}
          points={points}
        />
      </svg>
    </div>
  );
}
