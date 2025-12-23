export function prepareSaveData(cash, portfolio, stocks, news) {
  console.log("DEBUG → prepareSaveData called:", { cash, portfolio, stocks, news });

  const safeStocks = Array.isArray(stocks) ? stocks : [];
  const safeNews = Array.isArray(news) ? news : [];

  const obj = {
    cash: Number(cash) || 0,
    portfolio: portfolio || {},
    stocks: safeStocks.map(s => ({
      ...s,
      history: Array.isArray(s.history) ? s.history.slice(-40) : []
    })),
    news: safeNews.slice(0, 8),
    lastSaved: Date.now()
  };

  console.log("DEBUG → prepareSaveData output:", obj);

  return obj;
}

console.log("DEBUG → saveLoad.js LOADED");
