// src/pages/StockSimulator.jsx
import React, { useState, useEffect, useCallback } from "react";

import Header from "../components/Header.jsx";
import Notification from "../components/Notification.jsx";
import SummaryCards from "../components/SummaryCards.jsx";
import StockList from "../components/StockList.jsx";
import TradePanel from "../components/TradePanel.jsx";
import NewsFeed from "../components/NewsFeed.jsx";

import MarketIndexChart from "../components/MarketIndexChart.jsx";

import { INITIAL_CASH, COMPANIES } from "../backend/constants.js";
import { simulateTick, executeMarketOrder } from "../backend/marketEngine.js";
import {
  computeMarketIndex,
  getMarketIndexHistory,
  resetMarketIndex,
} from "../backend/marketIndexEngine.js";

import { saveGame, loadGame, deleteGame } from "../backend/storage.js";
import { prepareSaveData } from "../backend/saveLoad.js";

console.log("DEBUG → StockSimulator loaded");

// ------------------------------------------------------
// Initial Stock Setup
// ------------------------------------------------------
const INITIAL_STOCKS = COMPANIES.map((c) => ({
  ...c,
  price: c.basePrice,
  change: 0,
  close: c.basePrice,
  candles: [
    {
      time: Math.floor(Date.now() / 1000),
      open: c.basePrice,
      high: c.basePrice,
      low: c.basePrice,
      close: c.basePrice,
    },
  ],
}));

export default function StockSimulator() {
  const [cash, setCash] = useState(INITIAL_CASH);
  const [portfolio, setPortfolio] = useState({});
  const [stocks, setStocks] = useState(INITIAL_STOCKS);
  const [news, setNews] = useState([]);
  const [selectedStock, setSelectedStock] = useState(null);
  const [notification, setNotification] = useState(null);

  // local copy of index history for the chart
  const [marketIndexHistory, setMarketIndexHistory] = useState([]);

  // ------------------------------------------------------
  // Load Saved Game on Mount
  // ------------------------------------------------------
  useEffect(() => {
    async function loadData() {
      const data = await loadGame("stock-sim");
      if (!data) {
        // initialize index baseline to initial stocks
        resetMarketIndex();
        computeMarketIndex(INITIAL_STOCKS);
        setMarketIndexHistory(getMarketIndexHistory());
        return;
      }

      setCash(data.cash ?? INITIAL_CASH);
      setPortfolio(data.portfolio ?? {});
      setStocks(Array.isArray(data.stocks) ? data.stocks : INITIAL_STOCKS);
      setNews(Array.isArray(data.news) ? data.news : []);

      // reset and compute index baseline from loaded stocks
      resetMarketIndex();
      computeMarketIndex(Array.isArray(data.stocks) ? data.stocks : INITIAL_STOCKS);
      setMarketIndexHistory(getMarketIndexHistory());
    }
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ------------------------------------------------------
  // Autosave
  // ------------------------------------------------------
  useEffect(() => {
    const payload = prepareSaveData(cash, portfolio, stocks, news);
    saveGame("stock-sim", payload);
  }, [cash, portfolio, stocks, news]);

  // ------------------------------------------------------
  // Market Tick (3 seconds)
  // ------------------------------------------------------
  useEffect(() => {
    const interval = setInterval(() => {
      // Update stocks and compute index from updated snapshot
      setStocks((prev) => {
        const next = simulateTick(prev, setNews);

        // compute & store index (marketIndexEngine maintains history)
        try {
          computeMarketIndex(next);
          // update local copy of history for MarketIndexChart
          setMarketIndexHistory(getMarketIndexHistory());
        } catch (err) {
          console.warn("Market index compute error:", err);
        }

        return next;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // ------------------------------------------------------
  // Portfolio Values
  // ------------------------------------------------------
  const portfolioValue = stocks.reduce(
    (sum, s) => sum + (portfolio[s.symbol] || 0) * s.price,
    0
  );

  const totalValue = cash + portfolioValue;
  const totalReturn = ((totalValue - INITIAL_CASH) / INITIAL_CASH) * 100;

  // ------------------------------------------------------
  // Notifications
  // ------------------------------------------------------
  const notify = useCallback((msg, type = "success") => {
    setNotification({ message: msg, type });
    setTimeout(() => setNotification(null), 2000);
  }, []);

  // ------------------------------------------------------
  // Reset Game
  // ------------------------------------------------------
  const resetGame = async () => {
    await deleteGame("stock-sim");

    setCash(INITIAL_CASH);
    setPortfolio({});
    setStocks(INITIAL_STOCKS);
    setNews([]);
    setSelectedStock(null);

    // reset index baseline & history
    resetMarketIndex();
    computeMarketIndex(INITIAL_STOCKS);
    setMarketIndexHistory(getMarketIndexHistory());

    notify("Game reset!");
  };

  // ------------------------------------------------------
  // UI Layout
  // ------------------------------------------------------
  return (
    <div className="page p-4 min-h-screen text-white">
      <Header onReset={resetGame} />

      <Notification notification={notification} />

      {/* Summary Cards */}
      <SummaryCards
        cash={cash}
        portfolioValue={portfolioValue}
        totalValue={totalValue}
        totalReturn={totalReturn}
        format={(v) => `$${Number(v).toFixed(2)}`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
        {/* LEFT: Stock List */}
        <div className="lg:col-span-2">
          <StockList
            stocks={stocks}
            portfolio={portfolio}
            selectedStock={selectedStock}
            onSelect={setSelectedStock}
          />
        </div>

        {/* RIGHT COLUMN: Market Index → Trade Panel → News */}
        <div className="space-y-4">
          {/* MARKET INDEX CHART (moved to right column) */}
          <MarketIndexChart data={marketIndexHistory} />

          {/* TRADE PANEL */}
          <TradePanel
            selectedStock={selectedStock}
            stocks={stocks}
            portfolio={portfolio}
            cash={cash}
            setCash={setCash}
            setPortfolio={setPortfolio}
            notify={notify}
            executeOrder={executeMarketOrder}
          />

          {/* NEWS FEED */}
          <NewsFeed news={news} />
        </div>
      </div>
    </div>
  );
}
