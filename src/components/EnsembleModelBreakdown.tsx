import React from 'react';
import { SAMPLE_ENSEMBLE_MODELS } from '../data/mockMarketData';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, CartesianGrid } from 'recharts';
import { Network, CheckCircle2, Award, Zap, HelpCircle } from 'lucide-react';

export const EnsembleModelBreakdown: React.FC = () => {
  const shapData = [
    { feature: 'Indikator Suku Bunga (Fed Rate)', importance: 0.32 },
    { feature: 'Momentum RSI & MACD', importance: 0.26 },
    { feature: 'Sentimen Berita NLP (+0.78)', importance: 0.21 },
    { feature: 'Korelasi Kurs USD/IDR', importance: 0.12 },
    { feature: 'Kedalaman Bid Order Book', importance: 0.09 },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xl font-sans text-slate-800">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-md border border-blue-200">
              ENSEMBLE MODEL ENGINE
            </span>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Network className="w-5 h-5 text-blue-600" />
              <span>Sistem Keputusan AI: Model Ensemble & XAI</span>
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Menggabungkan Deep Learning, XGBoost, LSTM, dan Bayesian Voting untuk akurasi prediksi tertinggi.
          </p>
        </div>

        {/* Voting Engine Badge */}
        <div className="bg-slate-50 px-4 py-2 rounded-xl border border-slate-200 flex items-center space-x-3">
          <Zap className="w-5 h-5 text-amber-500 animate-pulse" />
          <div>
            <div className="text-[10px] text-slate-500 uppercase font-bold">Konsensus Voting Model</div>
            <div className="text-sm font-bold text-emerald-600 font-mono">4 dari 5 Model Memprediksi Naik (Bullish)</div>
          </div>
        </div>
      </div>

      {/* Model Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 my-6">
        {SAMPLE_ENSEMBLE_MODELS.map((model, idx) => (
          <div
            key={idx}
            className="bg-slate-50 p-4 rounded-xl border border-slate-200 hover:border-blue-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-bold text-slate-900 text-sm">{model.modelName}</span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                  Bobot {model.weight}%
                </span>
              </div>
              <div className="text-[11px] text-slate-500 mb-3 min-h-[32px]">{model.task}</div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1 font-medium">
                <span className="text-slate-500">Hasil:</span>
                <span
                  className={`font-mono font-black ${
                    model.prediction === 'BULLISH'
                      ? 'text-emerald-700'
                      : model.prediction === 'BEARISH'
                      ? 'text-rose-700'
                      : 'text-amber-700'
                  }`}
                >
                  {model.prediction === 'BULLISH' ? 'NAIK' : model.prediction === 'BEARISH' ? 'TURUN' : 'NETRAL'}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs mb-2 font-medium">
                <span className="text-slate-500">Akurasi Histori:</span>
                <span className="font-mono font-bold text-slate-800">{model.accuracy}%</span>
              </div>

              {/* Confidence Bar */}
              <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-blue-600 h-full rounded-full"
                  style={{ width: `${model.confidence}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Explainable AI SHAP Bar Chart */}
      <div className="mt-6 pt-5 border-t border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-500" />
            <span>Explainable AI (XAI) - Kontribusi Fitur Utama (Nilai SHAP)</span>
          </h3>
          <span className="text-xs text-slate-500 flex items-center gap-1 font-medium">
            <HelpCircle className="w-3.5 h-3.5" />
            Mengukur dampak relatif setiap indikator terhadap sinyal
          </span>
        </div>

        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              layout="vertical"
              data={shapData}
              margin={{ top: 5, right: 30, left: 180, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis type="number" stroke="#64748b" tick={{ fill: '#475569', fontSize: 11 }} />
              <YAxis
                type="category"
                dataKey="feature"
                stroke="#64748b"
                tick={{ fill: '#0f172a', fontSize: 11, fontWeight: '600' }}
              />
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
              <Bar dataKey="importance" radius={[0, 4, 4, 0]}>
                {shapData.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={index === 0 ? '#2563eb' : index === 1 ? '#0284c7' : '#059669'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
