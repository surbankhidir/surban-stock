export type LayerTab = 'DASHBOARD' | 'AI_FUSION' | 'RISK_BACKTEST' | 'DATA_PIPELINE' | 'MODEL_OPS';

export type AssetCategory = 'STOCK' | 'FOREX' | 'CRYPTO' | 'COMMODITY' | 'INDEX';

export interface MarketAsset {
  id: string;
  symbol: string;
  name: string;
  category: AssetCategory;
  price: number;
  change24h: number;
  changePercent24h: number;
  high24h: number;
  low24h: number;
  volume24h: string;
  prediction: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  confidenceScore: number; // e.g. 84 for 84%
  targetProfitPercent: number; // e.g. 4.2 for +4.2%
  stopLossPercent: number; // e.g. -1.7 for -1.7%
  riskRewardRatio: number; // e.g. 2.47
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  keyDrivers: string[];
}

export interface OHLCVDataPoint {
  timestamp: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  sma20?: number;
  ema20?: number;
  rsi?: number;
  macd?: number;
  macdSignal?: number;
  predictionUpper?: number; // Upper confidence bound
  predictionMean?: number;  // Forecast price
  predictionLower?: number; // Lower confidence bound
}

export interface OrderBookEntry {
  price: number;
  size: number;
  total: number;
}

export interface OrderBook {
  bids: OrderBookEntry[];
  asks: OrderBookEntry[];
}

export interface FeatureWeight {
  category: string;
  featureName: string;
  value: string | number;
  sentiment: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL';
  impactWeight: number; // 0 to 100
}

export interface ModelContribution {
  modelName: 'LSTM' | 'Transformer' | 'XGBoost' | 'Random Forest' | 'Bayesian Model';
  task: string; // e.g. Time Series Prediction, Pattern Analysis
  prediction: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  confidence: number;
  weight: number; // percentage in ensemble
  accuracy: number;
}

export interface SectorData {
  name: string;
  performance: number; // e.g. +2.4%
  marketCap: string;
  sentiment: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE';
  topStock: string;
  size: number; // For relative box sizing
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  timeAgo: string;
  impactStars: number; // 1 to 5
  sentiment: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  affectedAsset: string;
  summary: string;
}

export interface MacroIndicator {
  name: string;
  value: string;
  change: string;
  impact: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  nextRelease: string;
}

export interface BacktestResult {
  totalTrades: number;
  winRatePercent: number;
  profitFactor: number;
  totalReturnPercent: number;
  maxDrawdownPercent: number;
  sharpeRatio: number;
  equityCurve: { date: string; equity: number; benchmark: number }[];
}

export interface AIAnalysisResponse {
  assetSymbol: string;
  prediction: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  confidenceScore: number;
  targetPrice: number;
  stopLossPrice: number;
  timeframe: string;
  executiveSummary: string;
  technicalAnalysis: string;
  fundamentalAndMacro: string;
  sentimentAnalysis: string;
  keyCatalysts: string[];
  riskFactors: string[];
  recommendation: string;
}
