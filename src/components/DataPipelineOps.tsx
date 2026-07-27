import React, { useState } from 'react';
import { Database, Server, Cpu, RefreshCw, CheckCircle2, AlertCircle, Activity, HardDrive, Shield } from 'lucide-react';

export const DataPipelineOps: React.FC = () => {
  const [retrainingStatus, setRetrainingStatus] = useState<'IDLE' | 'RETRAINING' | 'COMPLETED'>('IDLE');

  const handleTriggerRetrain = () => {
    setRetrainingStatus('RETRAINING');
    setTimeout(() => {
      setRetrainingStatus('COMPLETED');
    }, 2500);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xl space-y-6 font-sans text-slate-800">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-md border border-blue-200">
              PIPELINE DATA & MLOPS
            </span>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Database className="w-5 h-5 text-blue-600" />
              <span>Pipelines Data & Pelatihan Ulang Otomatis</span>
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Streaming data real-time, pembersihan ETL, deteksi pergeseran tren pasar (Concept Drift), dan pelatihan ulang otomatis.
          </p>
        </div>

        {/* Retraining Action */}
        <button
          onClick={handleTriggerRetrain}
          disabled={retrainingStatus === 'RETRAINING'}
          className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-bold text-xs shadow-md transition-all self-start md:self-auto cursor-pointer"
        >
          <RefreshCw className={`w-4 h-4 ${retrainingStatus === 'RETRAINING' ? 'animate-spin' : ''}`} />
          <span>
            {retrainingStatus === 'RETRAINING'
              ? 'Melatih Ulang Model...'
              : retrainingStatus === 'COMPLETED'
              ? 'Model Berhasil Diperbarui!'
              : 'Jalankan Pelatihan Ulang Model'}
          </span>
        </button>
      </div>

      {/* Layer 1 Data Sources Grid */}
      <div>
        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <Server className="w-4 h-4 text-blue-600" />
          <span>Sumber Data Real-Time & Integrasi API</span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { name: 'Data Harga OHLCV & Ticks', source: 'Bursa Efek / Forex / Crypto Exchanges', status: 'STREAMING', latency: '12ms' },
            { name: 'API Berita Finansial', source: 'Reuters, CNBC, Katadata, CNBC Indonesia', status: 'SYNCHRONIZED', latency: '240ms' },
            { name: 'Sentimen Media Sosial', source: 'X / Twitter, Stockbit, Telegram', status: 'STREAMING', latency: '150ms' },
            { name: 'Data Ekonomi Makro', source: 'Bank Indonesia, BPS, The Fed, IMF', status: 'UPDATED', latency: '1.2s' },
          ].map((item, idx) => (
            <div key={idx} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs">
              <div className="flex items-center justify-between mb-1">
                <span className="font-extrabold text-slate-900">{item.name}</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              </div>
              <div className="text-[11px] text-slate-500 mb-2 font-medium">{item.source}</div>
              <div className="flex justify-between text-[10px] font-mono font-bold">
                <span className="text-emerald-700">{item.status}</span>
                <span className="text-slate-500">{item.latency}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Layer 2 Data Processing Standards */}
      <div className="bg-slate-50 p-5 rounded-xl border border-slate-200">
        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Aturan Pembersihan & Normalisasi Data (ETL)</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs">
            <div className="font-bold text-slate-900 mb-1">1. Penanganan Data Hilang</div>
            <p className="text-slate-600 text-[11px]">Otomatis menghapus nilai kosong dan melakukan interpolasi presisi pada tick harga.</p>
          </div>
          <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs">
            <div className="font-bold text-slate-900 mb-1">2. Eliminasi Duplikasi</div>
            <p className="text-slate-600 text-[11px]">Membuang data ganda dari multiple feed menggunakan hash berkecepatan tinggi.</p>
          </div>
          <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs">
            <div className="font-bold text-slate-900 mb-1">3. Penyesuaian Zona Waktu</div>
            <p className="text-slate-600 text-[11px]">Menyelaraskan semua timestamp data ke standar UTC ISO-8601 sebelum digabungkan.</p>
          </div>
          <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs">
            <div className="font-bold text-slate-900 mb-1">4. Sinkronisasi Interval</div>
            <p className="text-slate-600 text-[11px]">Membagi tick harga ke dalam kerangka waktu 1m, 15m, harian, dan mingguan.</p>
          </div>
        </div>
      </div>

      {/* Layer 8 Auto Learning & Concept Drift Monitor */}
      <div>
        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <Activity className="w-4 h-4 text-blue-600" />
          <span>Pemantauan Performa Model & Concept Drift</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div className="text-slate-500 font-bold mb-1">Status Pergeseran Pasar (Drift)</div>
            <div className="text-base font-black text-emerald-700 font-mono flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" />
              <span>STABIL (Tidak Ada Drift)</span>
            </div>
            <p className="text-[10px] text-slate-500 mt-1">Uji Statistik KS-Test Lolos (P-value = 0.42)</p>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div className="text-slate-500 font-bold mb-1">Root Mean Square Error (RMSE)</div>
            <div className="text-base font-black text-blue-700 font-mono">0.0142</div>
            <p className="text-[10px] text-slate-500 mt-1">Akurasi meningkat 3.8% pada epoch terakhir</p>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div className="text-slate-500 font-bold mb-1">Mean Absolute Error (MAE)</div>
            <div className="text-base font-black text-purple-700 font-mono">0.0098</div>
            <p className="text-[10px] text-slate-500 mt-1">Diuji pada 50,000 tick harga terbaru</p>
          </div>
        </div>
      </div>
    </div>
  );
};
