// src/components/SummaryCards.jsx
import { Wallet, DollarSign, BarChart3, TrendingUp, TrendingDown } from "lucide-react";

export default function SummaryCards({ cash, portfolioValue, totalValue, totalReturn, format }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">

      {/* Cash */}
      <div className="bg-white/10 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-1 text-gray-300">
          <Wallet className="w-5 h-5 text-blue-400" />
          Cash
        </div>
        <div className="text-2xl font-bold">{format(cash)}</div>
      </div>

      {/* Portfolio */}
      <div className="bg-white/10 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-1 text-gray-300">
          <DollarSign className="w-5 h-5 text-green-400" />
          Portfolio
        </div>
        <div className="text-2xl font-bold">{format(portfolioValue)}</div>
      </div>

      {/* Total */}
      <div className="bg-white/10 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-1 text-gray-300">
          <BarChart3 className="w-5 h-5 text-purple-400" />
          Total Value
        </div>
        <div className="text-2xl font-bold">{format(totalValue)}</div>
      </div>

      {/* Return */}
      <div className="bg-white/10 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-1 text-gray-300">
          {totalReturn >= 0 ? <TrendingUp className="w-5 h-5 text-green-400" /> : <TrendingDown className="w-5 h-5 text-red-400" />}
          Return
        </div>

        <div className={`text-2xl font-bold ${totalReturn >= 0 ? "text-green-400" : "text-red-400"}`}>
          {totalReturn >= 0 ? "+" : ""}
          {totalReturn.toFixed(2)}%
        </div>
      </div>

    </div>
  );
}
