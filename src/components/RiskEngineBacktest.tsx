import React, { useState } from 'react';
import { SAMPLE_BACKTEST_RESULT } from '../data/mockMarketData';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import { ShieldAlert, Target, Play, Award, RotateCcw, AlertTriangle, Scale } from 'lucide-react';

export const RiskEngineBacktest: React.FC = () => {
  const [initialCapital, setInitialCapital] = useState(10000);
  const [riskPerTrade, setRiskPerTrade] = useState(2); // 2%
  const [takeProfitPct, setTakeProfitPct] = useState(4.2);
  const [stopLossPct, setStopLossPct] = useState(1.7);

  const riskAmount = (initialCapital * riskPerTrade) / 100;
  const rewardRatio = (takeProfitPct / stopLossPct).toFixed(2);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xl space-y-6 font-sans text-slate-800">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-md border border-blue-200">
              SIMULASI & RISIKO
            </span>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-blue-600" />
              <span>Manajemen Risiko & Simulator Backtest Strategi</span>
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Menghitung estimasi kerugian maksimal, rasio profit/risiko, ukuran posisi, dan simulasi strategi historis.
          </p>
        </div>

        {/* Backtest Strategy Badge */}
        <div className="bg-slate-50 px-4 py-2 rounded-xl border border-slate-200 flex items-center space-x-3">
          <Award className="w-5 h-5 text-emerald-600" />
          <div>
            <div className="text-[10px] text-slate-500 uppercase font-bold">Sharpe Ratio</div>
            <div className="text-sm font-bold text-emerald-700 font-mono">
              {SAMPLE_BACKTEST_RESULT.sharpeRatio} (Sangat Baik)
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Risk Parameters Controls */}
      <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="text-xs font-bold text-slate-700 block mb-1">
            Modal Akun ($)
          </label>
          <input
            type="number"
            value={initialCapital}
            onChange={(e) => setInitialCapital(Number(e.target.value))}
            className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-2xs"
          />
        </div>

        <div>
          <label className="text-xs font-bold text-slate-700 block mb-1">
            Risiko Per Transaksi (%)
          </label>
          <input
            type="number"
            value={riskPerTrade}
            onChange={(e) => setRiskPerTrade(Number(e.target.value))}
            className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-2xs"
          />
        </div>

        <div>
          <label className="text-xs font-bold text-slate-700 block mb-1">
            Target Profit (%)
          </label>
          <input
            type="number"
            value={takeProfitPct}
            onChange={(e) => setTakeProfitPct(Number(e.target.value))}
            className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-2xs"
          />
        </div>

        <div>
          <label className="text-xs font-bold text-slate-700 block mb-1">
            Batas Stop Loss (%)
          </label>
          <input
            type="number"
            value={stopLossPct}
            onChange={(e) => setStopLossPct(Number(e.target.value))}
            className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-2xs"
          />
        </div>
      </div>

      {/* Derived Risk Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <div className="text-[11px] font-bold text-slate-500 mb-1">Maksimal Risiko Posisi</div>
          <div className="text-lg font-black font-mono text-slate-900">${riskAmount.toFixed(2)}</div>
        </div>

        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <div className="text-[11px] font-bold text-slate-500 mb-1">Rasio Profit vs Risiko</div>
          <div className="text-lg font-black font-mono text-emerald-700">{rewardRatio} : 1</div>
        </div>

        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <div className="text-[11px] font-bold text-slate-500 mb-1">Akurasi Historis (Win Rate)</div>
          <div className="text-lg font-black font-mono text-blue-700">
            {SAMPLE_BACKTEST_RESULT.winRatePercent}%
          </div>
        </div>

        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <div className="text-[11px] font-bold text-slate-500 mb-1">Max Drawdown Portofolio</div>
          <div className="text-lg font-black font-mono text-rose-700">
            {SAMPLE_BACKTEST_RESULT.maxDrawdownPercent}%
          </div>
        </div>
      </div>

      {/* Historical Backtest Equity Curve Chart */}
      <div className="bg-slate-50 p-5 rounded-xl border border-slate-200">
        <h4 className="text-sm font-bold text-slate-900 mb-4 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Scale className="w-4 h-4 text-blue-600" />
            Grafik Pertumbuhan Ekuitas (Backtest AI vs Indeks Acuan)
          </span>
          <span className="text-xs text-emerald-700 font-mono font-black">
            Total Return +{SAMPLE_BACKTEST_RESULT.totalReturnPercent}%
          </span>
        </h4>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={SAMPLE_BACKTEST_RESULT.equityCurve}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="date" stroke="#64748b" tick={{ fill: '#475569', fontSize: 11 }} />
              <YAxis stroke="#64748b" tick={{ fill: '#475569', fontSize: 11 }} orientation="right" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  borderColor: '#cbd5e1',
                  borderRadius: '12px',
                  color: '#0f172a',
                  boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)',
                  fontSize: '12px',
                  fontWeight: '600',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
              <Line
                type="monotone"
                dataKey="equity"
                name="Strategi AI Ensemble ($)"
                stroke="#059669"
                strokeWidth={3}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="benchmark"
                name="S&P 500 Benchmark ($)"
                stroke="#94a3b8"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
