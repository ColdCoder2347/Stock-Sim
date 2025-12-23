// src/components/StockList.jsx
import React from "react";
import CandlestickChart from "./CandlestickChart.jsx";
import { sectorSentiment } from "../backend/marketEngine";   // <-- ADD THIS

export default function StockList({
  stocks = [],
  portfolio = {},
  selectedStock,
  onSelect,
}) {
  return (
    <div className="bg-gray-900/40 rounded-xl p-4">
      <h2 className="text-xl font-semibold mb-4">Market Overview</h2>

      <div className="space-y-3">
        {stocks.map((stock) => {
          const isSelected = selectedStock === stock.symbol;

          // --- SECTOR SENTIMENT LOOKUP ---
          const sentiment = sectorSentiment[stock.sector] ?? 0;

          const outlineClass =
            sentiment > 0.05
              ? "ring-2 ring-green-500"
              : sentiment < -0.05
              ? "ring-2 ring-red-500"
              : "ring-1 ring-gray-700";

          return (
            <div
              key={stock.symbol}
              role="button"
              tabIndex={0}
              onClick={() => onSelect(stock.symbol)}
              onKeyDown={(e) => e.key === "Enter" && onSelect(stock.symbol)}
              className={`p-3 rounded-lg cursor-pointer transition-all border ${outlineClass}
                ${isSelected ? "border-blue-400 bg-blue-500/10" : "border-gray-700 hover:border-gray-500"}
              `}
            >
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-lg font-bold">{stock.symbol}</div>
                  <div className="text-sm text-gray-400">{stock.name}</div>
                </div>

                <div className="flex items-center gap-4">
                  {/* Price */}
                  <div className="text-right">
                    <div className="text-lg font-bold">
                      ${Number(stock.price).toFixed(2)}
                    </div>
                    <div
                      className={`text-sm ${
                        stock.change >= 0
                          ? "text-green-400"
                          : "text-red-400"
                      }`}
                    >
                      {stock.change >= 0 ? "+" : ""}
                      {Number(stock.change).toFixed(2)}%
                    </div>
                  </div>

                  {/* Mini candlestick */}
                  <div className="w-40 h-16 pointer-events-none">
                    <CandlestickChart
                      candles={stock.candles || []}
                      width={160}
                      height={56}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
