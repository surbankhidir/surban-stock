import React, { useState } from 'react';
import { MarketAsset, OHLCVDataPoint, OrderBook } from '../types';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Area,
} from 'recharts';
import {
  BarChart2,
  TrendingUp,
  Sliders,
  Layers,
  ArrowUp,
  ArrowDown,
  Info,
} from 'lucide-react';

interface InteractiveChartEngineProps {
  asset: MarketAsset;
  dataPoints: OHLCVDataPoint[];
  orderBook: OrderBook;
}

export const InteractiveChartEngine: React.FC<InteractiveChartEngineProps> = ({
  asset,
  dataPoints,
  orderBook,
}) => {
  const [chartType, setChartType] = useState<'PRICE' | 'ORDER_BOOK'>('PRICE');
  const [timeframe, setTimeframe] = useState<'1m' | '15m' | '1h' | '1D' | '1W'>('1D');
  const [showSMA, setShowSMA] = useState(true);
  const [showEMA, setShowEMA] = useState(true);
  const [showPredictionCorridor, setShowPredictionCorridor] = useState(true);
  const [showVolume, setShowVolume] = useState(true);

  const minPrice = Math.min(...dataPoints.map((d) => d.low)) * 0.99;
  const maxPrice = Math.max(...dataPoints.map((d) => d.predictionUpper || d.high)) * 1.01;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xl font-sans text-slate-800">
      {/* Header Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-blue-600" />
              <span>Grafik Teknikal Interaktif & AI ({asset.symbol})</span>
            </h3>
            <span className="text-xs bg-blue-50 text-blue-700 font-mono font-bold px-2 py-0.5 rounded-md border border-blue-200">
              Interval {timeframe}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Data harga OHLCV realtime, indikator teknikal SMA/EMA & pita probabilitas AI
          </p>
        </div>

        {/* View & Timeframe Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Chart View Toggle */}
          <div className="bg-slate-100 p-1 rounded-xl border border-slate-200 flex items-center space-x-1">
            <button
              onClick={() => setChartType('PRICE')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                chartType === 'PRICE'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Grafik Harga & Pita AI
            </button>
            <button
              onClick={() => setChartType('ORDER_BOOK')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                chartType === 'ORDER_BOOK'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Kedalaman Order Book
            </button>
          </div>

          {/* Timeframes */}
          <div className="bg-slate-100 p-1 rounded-xl border border-slate-200 flex items-center space-x-1">
            {(['1m', '15m', '1h', '1D', '1W'] as const).map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-colors ${
                  timeframe === tf
                    ? 'bg-white text-blue-700 border border-slate-300 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Indicator Toggles */}
      {chartType === 'PRICE' && (
        <div className="flex flex-wrap items-center gap-3 mb-4 text-xs font-medium">
          <span className="text-slate-500 flex items-center gap-1 font-bold">
            <Sliders className="w-3.5 h-3.5 text-blue-600" />
            <span>Indikator Overlay:</span>
          </span>

          <label className="flex items-center space-x-1.5 cursor-pointer bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100">
            <input
              type="checkbox"
              checked={showSMA}
              onChange={(e) => setShowSMA(e.target.checked)}
              className="rounded bg-white border-slate-300 text-blue-600 focus:ring-0"
            />
            <span className="w-2.5 h-0.5 bg-amber-500 rounded"></span>
            <span>SMA 20</span>
          </label>

          <label className="flex items-center space-x-1.5 cursor-pointer bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100">
            <input
              type="checkbox"
              checked={showEMA}
              onChange={(e) => setShowEMA(e.target.checked)}
              className="rounded bg-white border-slate-300 text-purple-600 focus:ring-0"
            />
            <span className="w-2.5 h-0.5 bg-purple-600 rounded"></span>
            <span>EMA 20</span>
          </label>

          <label className="flex items-center space-x-1.5 cursor-pointer bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100">
            <input
              type="checkbox"
              checked={showPredictionCorridor}
              onChange={(e) => setShowPredictionCorridor(e.target.checked)}
              className="rounded bg-white border-slate-300 text-blue-600 focus:ring-0"
            />
            <span className="w-2.5 h-2.5 bg-blue-100 border border-blue-400 rounded-sm"></span>
            <span>Koridor AI Forecast (90% CI)</span>
          </label>

          <label className="flex items-center space-x-1.5 cursor-pointer bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100">
            <input
              type="checkbox"
              checked={showVolume}
              onChange={(e) => setShowVolume(e.target.checked)}
              className="rounded bg-white border-slate-300 text-slate-500 focus:ring-0"
            />
            <span className="w-2.5 h-2 bg-slate-400 rounded-sm"></span>
            <span>Batang Volume</span>
          </label>
        </div>
      )}

      {/* Chart Canvas */}
      {chartType === 'PRICE' ? (
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={dataPoints} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorPrediction" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="timestamp" stroke="#64748b" tick={{ fill: '#475569', fontSize: 11 }} />
              <YAxis
                domain={[minPrice, maxPrice]}
                stroke="#64748b"
                tick={{ fill: '#475569', fontSize: 11 }}
                orientation="right"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  borderColor: '#cbd5e1',
                  borderRadius: '12px',
                  boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)',
                  fontSize: '12px',
                  color: '#0f172a',
                  fontWeight: '600',
                }}
              />

              {/* Volume Bars */}
              {showVolume && (
                <Bar dataKey="volume" yAxisId="volumeAxis" fill="#cbd5e1" opacity={0.6} />
              )}

              {/* AI Prediction Corridor */}
              {showPredictionCorridor && (
                <Area
                  type="monotone"
                  dataKey="predictionUpper"
                  stroke="#2563eb"
                  strokeDasharray="4 4"
                  fillOpacity={1}
                  fill="url(#colorPrediction)"
                />
              )}

              {/* Close Price Line */}
              <Line
                type="monotone"
                dataKey="close"
                stroke="#2563eb"
                strokeWidth={2.5}
                dot={false}
                name="Harga Penutupan"
              />

              {/* SMA Line */}
              {showSMA && (
                <Line
                  type="monotone"
                  dataKey="sma20"
                  stroke="#d97706"
                  strokeWidth={1.5}
                  dot={false}
                  name="SMA 20"
                />
              )}

              {/* EMA Line */}
              {showEMA && (
                <Line
                  type="monotone"
                  dataKey="ema20"
                  stroke="#7c3aed"
                  strokeWidth={1.5}
                  dot={false}
                  name="EMA 20"
                />
              )}

              {/* AI Forecast Mean Line */}
              {showPredictionCorridor && (
                <Line
                  type="monotone"
                  dataKey="predictionMean"
                  stroke="#0284c7"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  name="Proyeksi Rata-rata AI"
                />
              )}
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      ) : (
        /* Order Book Depth View */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-80 overflow-y-auto">
          {/* Bids Column */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <h4 className="text-xs font-black text-emerald-700 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <ArrowUp className="w-4 h-4" />
              <span>Antrean Penawaran Beli (Bids)</span>
            </h4>
            <div className="space-y-1.5 font-mono text-xs">
              <div className="grid grid-cols-3 text-slate-500 font-bold text-[10px] pb-1 border-b border-slate-200">
                <span>Harga</span>
                <span className="text-right">Jumlah (Size)</span>
                <span className="text-right">Total Kedalaman</span>
              </div>
              {orderBook.bids.map((b, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-3 py-1 text-slate-800 hover:bg-emerald-100/60 px-1 rounded transition-colors"
                >
                  <span className="text-emerald-700 font-black">{b.price.toFixed(2)}</span>
                  <span className="text-right font-medium">{b.size}</span>
                  <span className="text-right text-slate-500">{b.total}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Asks Column */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <h4 className="text-xs font-black text-rose-700 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <ArrowDown className="w-4 h-4" />
              <span>Antrean Penawaran Jual (Asks)</span>
            </h4>
            <div className="space-y-1.5 font-mono text-xs">
              <div className="grid grid-cols-3 text-slate-500 font-bold text-[10px] pb-1 border-b border-slate-200">
                <span>Harga</span>
                <span className="text-right">Jumlah (Size)</span>
                <span className="text-right">Total Kedalaman</span>
              </div>
              {orderBook.asks.map((a, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-3 py-1 text-slate-800 hover:bg-rose-100/60 px-1 rounded transition-colors"
                >
                  <span className="text-rose-700 font-black">{a.price.toFixed(2)}</span>
                  <span className="text-right font-medium">{a.size}</span>
                  <span className="text-right text-slate-500">{a.total}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Footer Info */}
      <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-600">
        <div className="flex items-center space-x-1.5">
          <Info className="w-3.5 h-3.5 text-blue-600" />
          <span>
            Input Fitur AI: RSI 14 = 38.4, MACD = +1.42, Volatilitas Rolling = 1.24%
          </span>
        </div>
        <span className="font-mono text-slate-500 font-semibold">Tersinkronisasi Realtime TimeSeries DB</span>
      </div>
    </div>
  );
};
