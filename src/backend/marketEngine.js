// src/backend/marketEngine.js
import { NEWS_EVENTS } from "./constants";

console.log("DEBUG → marketEngine.js LOADED");

// =============================
//  SECTOR SENTIMENT EXPORT
// =============================
export const sectorSentiment = {};

// =============================
//  MARKET CYCLE STATE
// =============================
let marketCycle = 0;
let cycleMomentum = 0;

const CYCLE_DECAY = 0.98;
const MOMENTUM_DECAY = 0.90;
const CYCLE_SHIFT_PROB = 0.015;

// =============================
//  BEHAVIORAL STATES (DISABLED)
// =============================

// let marketFear = 0;      // (-1 = greed, +1 = fear)
// let panicLevel = 0;
// let euphoriaLevel = 0;

// const FEAR_DECAY = 0.97;
// const PANIC_DECAY = 0.90;
// const EUPHORIA_DECAY = 0.92;

// =============================
//  UTILS: Normal Distribution
// =============================
function randomNormal() {
  const u = Math.random();
  const v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

// =============================
//  ORDER BOOK GENERATION
// =============================
function generateOrderBook(mid, volatility) {
  const levels = [];
  for (let i = 1; i <= 5; i++) {
    const offset = (i * 0.0007 * mid) + (volatility * 0.003 * mid);
    levels.push({
      bid: Number((mid - offset).toFixed(2)),
      ask: Number((mid + offset).toFixed(2)),
      bidSize: Math.floor(Math.random() * 900 + 100),
      askSize: Math.floor(Math.random() * 900 + 100),
    });
  }
  return levels;
}

// =============================
//  MAIN SIMULATION ENGINE
// =============================
export function simulateTick(stocks, setNews) {
  const updated = stocks.map(stock => {
    const prevClose = stock.close ?? stock.price ?? stock.basePrice;

    if (!stock.momentum) stock.momentum = 0;

    // -----------------------------
    // 1) GEOMETRIC BROWNIAN MOTION
    // -----------------------------
    const drift = 0.0003;
    const randomShock = randomNormal() * stock.volatility;
    const gbmFactor = Math.exp(drift + randomShock);

    // -----------------------------
    // 2) MARKET CYCLE FACTORS
    // -----------------------------
    if (Math.random() < CYCLE_SHIFT_PROB) {
      marketCycle += (Math.random() - 0.5) * 0.15;
    }

    cycleMomentum += marketCycle * 0.001;

    const cycleEffect = 1 + marketCycle * 0.01 + cycleMomentum * 0.005;

    // -----------------------------
    // 3) STOCK MOMENTUM
    // -----------------------------
    const momentumEffect = 1 + stock.momentum * 0.008;

    // -----------------------------
    // 4) NEWS IMPACT
    // -----------------------------
    let newsImpact = 1;

    if (Math.random() < 0.05) {
      const events = NEWS_EVENTS.filter(e => e.company === stock.symbol);
      if (events.length > 0) {
        const selected = events[Math.floor(Math.random() * events.length)];

        stock.momentum += selected.impact * 2;

        setNews(prev => [
          {
            symbol: stock.symbol,
            text: selected.text,
            impact: selected.impact,
            time: new Date().toLocaleTimeString(),
          },
          ...prev.slice(0, 14),
        ]);

        newsImpact = 1 + selected.impact;
      }
    }

    // -----------------------------
    // 5) PRELIM PRICE (NO EMOTION)
    // -----------------------------
    let tempPrice =
      prevClose *
      gbmFactor *
      cycleEffect *
      momentumEffect *
      newsImpact;

    const pctChange = (tempPrice - prevClose) / prevClose;

    // -----------------------------
    // 6) BEHAVIORAL EFFECTS DISABLED
    // -----------------------------

    // if (pctChange < -0.03) {
    //   panicLevel += Math.abs(pctChange) * 8;
    //   marketFear += 0.02;
    // }

    // if (pctChange > 0.03) {
    //   euphoriaLevel += pctChange * 6;
    //   marketFear -= 0.01;
    // }

    // const fearEffect = 1 - Math.max(marketFear, 0) * 0.03;
    // const greedEffect = 1 + Math.max(-marketFear, 0) * 0.02;
    // const panicEffect = panicLevel > 0 ? 1 - panicLevel * 0.04 : 1;
    // const euphoricEffect = 1 + euphoriaLevel * 0.03;

    // const behavioralFactor =
    //   fearEffect *
    //   greedEffect *
    //   panicEffect *
    //   euphoricEffect;

    // DISABLED → behavioralFactor = 1
    const behavioralFactor = 1;

    // -----------------------------
    // FINAL PRICE
    // -----------------------------
    let newClose = tempPrice * behavioralFactor;
    newClose = Math.max(newClose, 1);

    const actualPctChange = (newClose - prevClose) / prevClose;

    // -----------------------------
    // UPDATE MOMENTUM
    // -----------------------------
    stock.momentum =
      stock.momentum * MOMENTUM_DECAY + actualPctChange * 5;

    // -----------------------------
    // UPDATE SECTOR SENTIMENT
    // -----------------------------
    if (!sectorSentiment[stock.sector]) {
      sectorSentiment[stock.sector] = 0;
    }

    sectorSentiment[stock.sector] =
      sectorSentiment[stock.sector] * 0.9 +
      stock.momentum * 0.1 +
      actualPctChange * 0.2;

    // -----------------------------
    // BID–ASK & ORDER BOOK
    // -----------------------------
    const baseSpread = Math.max(0.001 * newClose, 0.02);
    const boost = stock.volatility * 5;
    const spread = baseSpread * (1 + boost);

    const bid = Math.max(newClose - spread / 2, 0.01);
    const ask = Math.max(newClose + spread / 2, bid + 0.01);

    const orderBook = generateOrderBook(newClose, stock.volatility);

    // -----------------------------
    // CANDLE DATA
    // -----------------------------
    const candle = {
      time: Math.floor(Date.now() / 1000),
      open: prevClose,
      close: newClose,
      high: Math.max(prevClose, newClose) * (1 + Math.random() * 0.02),
      low: Math.min(prevClose, newClose) * (1 - Math.random() * 0.02),
    };

    return {
      ...stock,
      price: newClose,
      close: newClose,
      change: actualPctChange * 100,
      momentum: stock.momentum,

      bid: Number(bid.toFixed(2)),
      ask: Number(ask.toFixed(2)),
      spread: Number((ask - bid).toFixed(2)),
      orderBook,

      candles: [...(stock.candles || []).slice(-30), candle],
    };
  });

  // -----------------------------
  // DECAY GLOBAL STATES (DISABLED)
  // -----------------------------

  // marketFear *= FEAR_DECAY;
  // panicLevel *= PANIC_DECAY;
  // euphoriaLevel *= EUPHORIA_DECAY;

  marketCycle *= CYCLE_DECAY;
  cycleMomentum *= CYCLE_DECAY;

  return updated;
}

// =============================
// ORDER EXECUTION (UNCHANGED)
// =============================
export function executeMarketOrder(stock, quantity) {
  let remaining = Math.abs(quantity);
  let cost = 0;
  const isBuy = quantity > 0;
  const levels = stock.orderBook;

  if (isBuy) {
    for (const L of levels) {
      if (remaining <= 0) break;
      const take = Math.min(L.askSize, remaining);
      cost += take * L.ask;
      remaining -= take;
    }
    if (remaining > 0) {
      cost += remaining * stock.ask * 1.02;
    }
    return { type: "buy", avgPrice: cost / Math.abs(quantity) };
  }

  for (const L of levels) {
    if (remaining <= 0) break;
    const take = Math.min(L.bidSize, remaining);
    cost += take * L.bid;
    remaining -= take;
  }
  if (remaining > 0) {
    cost += remaining * stock.bid * 0.98;
  }

  return { type: "sell", avgPrice: cost / Math.abs(quantity) };
}
