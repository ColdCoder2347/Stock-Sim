import React, { useMemo } from "react";

export default function CandlestickChart({
  candles = [],
  width = 200,
  height = 60,
}) {
  const N = Math.min(25, candles.length); // show last candles
  const data = candles.slice(-N);

  const pad = { top: 4, bottom: 4, left: 4, right: 4 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;

  // Min/max for scaling
  const { min, max } = useMemo(() => {
    if (data.length === 0) return { min: 0, max: 1 };
    let lo = Infinity,
      hi = -Infinity;
    data.forEach((c) => {
      lo = Math.min(lo, c.low);
      hi = Math.max(hi, c.high);
    });
    if (lo === hi) {
      lo *= 0.95;
      hi *= 1.05;
    }
    return { min: lo, max: hi };
  }, [data]);

  const priceY = (p) =>
    pad.top + innerH - ((p - min) / (max - min)) * innerH;

  const candleWidth = Math.max(3, innerW / N - 2);

  return (
    <svg
      width={width}
      height={height}
      style={{ display: "block", margin: "0 auto" }}
    >
      {/* Optional background grid */}
      <g opacity="0.08" stroke="#fff">
        <line
          x1={pad.left}
          x2={width - pad.right}
          y1={height / 2}
          y2={height / 2}
        />
      </g>

      {data.map((c, i) => {
        const cx = pad.left + i * (innerW / N) + candleWidth / 2;

        const yOpen = priceY(c.open);
        const yClose = priceY(c.close);
        const yHigh = priceY(c.high);
        const yLow = priceY(c.low);

        const bullish = c.close >= c.open;
        const color = bullish ? "#16a34a" : "#ef4444";

        return (
          <g key={i}>
            {/* wick */}
            <line
              x1={cx}
              x2={cx}
              y1={yHigh}
              y2={yLow}
              stroke={color}
              strokeWidth="1"
            />

            {/* body */}
            <rect
              x={cx - candleWidth / 2}
              y={Math.min(yOpen, yClose)}
              width={candleWidth}
              height={Math.max(1, Math.abs(yClose - yOpen))}
              fill={color}
              rx="1"
            />
          </g>
        );
      })}
    </svg>
  );
}
