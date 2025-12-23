// src/components/NewsFeed.jsx
import React from "react";
import { Newspaper } from "lucide-react";

export default function NewsFeed({ news }) {
  return (
    <div className="bg-white/10 p-4 rounded-lg border border-white/20 mt-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <Newspaper className="w-5 h-5 text-blue-300" />
        <h2 className="text-xl font-bold">Market News</h2>
      </div>

      {/* Empty State */}
      {news.length === 0 && (
        <p className="text-gray-400 text-sm">
          No news yet — the market is calm.
        </p>
      )}

      {/* News List */}
      <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
        {news.map((item, index) => (
          <div
            key={index}
            className="bg-white/5 p-3 rounded-lg border border-white/10 hover:border-blue-400 transition-all"
          >
            {/* Stock + Time */}
            <div className="flex justify-between mb-1">
              <span className="text-blue-300 font-bold">{item.symbol}</span>
              <span className="text-gray-400 text-xs">{item.time}</span>
            </div>

            {/* News message */}
            <div className="text-sm mb-1">{item.text}</div>

            {/* Impact */}
            <div
              className={`text-xs font-semibold ${
                item.impact >= 0 ? "text-green-400" : "text-red-400"
              }`}
            >
              Impact: {(item.impact * 100).toFixed(1)}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
