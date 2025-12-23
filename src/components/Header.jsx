// src/components/Header.jsx
import { BarChart3, RefreshCw } from "lucide-react";

export default function Header({ onReset }) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <BarChart3 className="w-8 h-8 text-blue-400" />
        <h1 className="text-3xl font-bold">Mini Stock Market</h1>
      </div>

      <button
        onClick={onReset}
        className="p-2 bg-white/5 hover:bg-white/10 rounded transition"
      >
        <RefreshCw className="w-5 h-5" />
      </button>
    </div>
  );
}
