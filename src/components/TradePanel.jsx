// src/components/TradePanel.jsx
import React, { useState, useEffect } from "react";

export default function TradePanel({
  selectedStock,
  stocks,
  portfolio,
  cash,
  setCash,
  setPortfolio,
  notify,
  executeOrder,    // <-- NEW realistic trade executor
}) {
  const [quantity, setQuantity] = useState("");

  // Reset qty when switching stocks
  useEffect(() => setQuantity(""), [selectedStock]);

  if (!selectedStock) {
    return (
      <div className="bg-gray-900/40 rounded-xl p-4 text-gray-400">
        Select a stock to trade.
      </div>
    );
  }

  const stock = stocks.find((s) => s.symbol === selectedStock);
  if (!stock) return null;

  const owned = portfolio[selectedStock] || 0;

  // ============================
  // EXECUTE TRADE USING ORDER BOOK
  // ============================
  const handleTrade = (side) => {
    const qty = Number(quantity);

    if (!qty || qty <= 0) {
      return notify("Enter a valid quantity", "error");
    }

    const orderQty = side === "buy" ? qty : -qty;

    // Use order book execution engine
    const { avgPrice } = executeOrder(stock, orderQty);

    if (side === "buy") {
      const totalCost = avgPrice * qty;

      if (totalCost > cash) {
        return notify("Not enough cash!", "error");
      }

      setCash(cash - totalCost);
      setPortfolio({
        ...portfolio,
        [selectedStock]: owned + qty,
      });

      notify(`Bought ${qty} @ $${avgPrice.toFixed(2)}`);
    }

    if (side === "sell") {
      if (qty > owned) {
        return notify("You don't own enough shares!", "error");
      }

      const totalGain = avgPrice * qty;

      setCash(cash + totalGain);
      setPortfolio({
        ...portfolio,
        [selectedStock]: owned - qty,
      });

      notify(`Sold ${qty} @ $${avgPrice.toFixed(2)}`);
    }
  };

  return (
    <div className="bg-gray-900/40 rounded-xl p-4">
      <h2 className="text-xl font-semibold mb-3">Trade</h2>

      <div className="mb-2">
        <div className="text-lg font-bold">{stock.symbol}</div>
        <div className="text-sm text-gray-400">{stock.name}</div>
      </div>

      {/* REAL EXECUTION PRICES */}
      <div className="grid grid-cols-2 gap-2 text-sm mb-3">
        <div className="bg-gray-800 p-2 rounded">
          <div className="text-gray-400">Bid</div>
          <div className="text-green-400 font-bold">
            ${stock.bid?.toFixed(2)}
          </div>
        </div>

        <div className="bg-gray-800 p-2 rounded">
          <div className="text-gray-400">Ask</div>
          <div className="text-red-400 font-bold">
            ${stock.ask?.toFixed(2)}
          </div>
        </div>

        <div className="bg-gray-800 p-2 rounded col-span-2">
          <div className="text-gray-400">Spread</div>
          <div className="font-bold">${stock.spread?.toFixed(2)}</div>
        </div>
      </div>

      {/* QTY INPUT */}
      <input
        type="number"
        className="w-full p-2 rounded bg-gray-800 border border-gray-700 mb-3"
        placeholder="Quantity"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />

      {/* ACTION BUTTONS */}
      <div className="grid grid-cols-2 gap-2">
        <button
          className="p-2 rounded bg-green-600 hover:bg-green-700 font-semibold"
          onClick={() => handleTrade("buy")}
        >
          Buy @ Ask
        </button>
        <button
          className="p-2 rounded bg-red-600 hover:bg-red-700 font-semibold"
          onClick={() => handleTrade("sell")}
        >
          Sell @ Bid
        </button>
      </div>

      {/* OWNED INFO */}
      <div className="mt-4 text-sm text-gray-400">
        Owned:{" "}
        <span className="font-semibold text-white">
          {owned} shares
        </span>
      </div>
    </div>
  );
}
