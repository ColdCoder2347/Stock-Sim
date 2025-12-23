// src/backend/marketIndexEngine.js

// Market Index = Equal-weight average of all stock prices
// Normalized to start at 1000 for a clean chart.

let indexHistory = [];
let baseAvgPrice = null;
const MAX_HISTORY = 300;

// Compute new index value
export function computeMarketIndex(stocks) {
  if (!Array.isArray(stocks) || stocks.length === 0) return 1000;

  // Average stock price
  const avgPrice =
    stocks.reduce((sum, s) => sum + (Number(s.price) || Number(s.close) || s.basePrice || 0), 0) /
    stocks.length;

  // First tick: set baseline
  if (baseAvgPrice === null) {
    baseAvgPrice = avgPrice || 1;
  }

  // Normalize
  const normalized = (avgPrice / baseAvgPrice) * 1000;

  // Store history
  indexHistory.push({
    time: Date.now(),
    value: normalized,
  });

  // Limit history for performance
  if (indexHistory.length > MAX_HISTORY) indexHistory.shift();

  return normalized;
}

// Get all saved index points
export function getMarketIndexHistory() {
  return indexHistory;
}

// Simple summary
export function getMarketIndexSummary() {
  if (indexHistory.length < 2) return { value: 1000, change: 0 };

  const last = indexHistory[indexHistory.length - 1].value;
  const prev = indexHistory[indexHistory.length - 2].value;

  return {
    value: last,
    change: ((last - prev) / prev) * 100,
  };
}

// Reset (used when resetting game)
export function resetMarketIndex() {
  indexHistory = [];
  baseAvgPrice = null;
}
