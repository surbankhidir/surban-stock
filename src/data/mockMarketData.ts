import {
  MarketAsset,
  OHLCVDataPoint,
  OrderBook,
  FeatureWeight,
  ModelContribution,
  SectorData,
  NewsItem,
  MacroIndicator,
  BacktestResult,
} from '../types';

export const INITIAL_ASSETS: MarketAsset[] = [
  {
    id: 'bbca',
    symbol: 'BBCA',
    name: 'Bank Central Asia Tbk',
    category: 'STOCK',
    price: 10250,
    change24h: 225,
    changePercent24h: 2.24,
    high24h: 10325,
    low24h: 10025,
    volume24h: '48.2M',
    prediction: 'BULLISH',
    confidenceScore: 84,
    targetProfitPercent: 4.2,
    stopLossPercent: -1.7,
    riskRewardRatio: 2.47,
    riskLevel: 'LOW',
    keyDrivers: ['RSI Oversold Bounce', 'Strong Net Foreign Inflow', 'Fed Rate Cut Expectation'],
  },
  {
    id: 'ihsg',
    symbol: 'IHSG',
    name: 'Jakarta Composite Index',
    category: 'INDEX',
    price: 7685.4,
    change24h: 84.2,
    changePercent24h: 1.11,
    high24h: 7710.0,
    low24h: 7590.2,
    volume24h: '18.4B',
    prediction: 'BULLISH',
    confidenceScore: 78,
    targetProfitPercent: 3.1,
    stopLossPercent: -1.2,
    riskRewardRatio: 2.58,
    riskLevel: 'LOW',
    keyDrivers: ['Banking Sector Rally', 'Stable IDR Exchange Rate', 'GDP Growth 5.12%'],
  },
  {
    id: 'usdidr',
    symbol: 'USD/IDR',
    name: 'US Dollar / Indonesian Rupiah',
    category: 'FOREX',
    price: 15640,
    change24h: -85,
    changePercent24h: -0.54,
    high24h: 15730,
    low24h: 15610,
    volume24h: '$3.4B',
    prediction: 'BEARISH',
    confidenceScore: 72,
    targetProfitPercent: 2.8,
    stopLossPercent: -1.1,
    riskRewardRatio: 2.55,
    riskLevel: 'MEDIUM',
    keyDrivers: ['DXY Index Weakness', 'Bank Indonesia Intervention', 'Trade Surplus Expansion'],
  },
  {
    id: 'gold',
    symbol: 'XAU/USD',
    name: 'Gold Commodity',
    category: 'COMMODITY',
    price: 2418.5,
    change24h: 18.2,
    changePercent24h: 0.76,
    high24h: 2430.0,
    low24h: 2398.1,
    volume24h: '$42.1B',
    prediction: 'BULLISH',
    confidenceScore: 81,
    targetProfitPercent: 3.8,
    stopLossPercent: -1.4,
    riskRewardRatio: 2.71,
    riskLevel: 'LOW',
    keyDrivers: ['Geopolitical Safe Haven demand', 'Central Bank Accumulation', 'Yields Retracting'],
  },
  {
    id: 'eurusd',
    symbol: 'EUR/USD',
    name: 'Euro / US Dollar',
    category: 'FOREX',
    price: 1.0892,
    change24h: 0.0034,
    changePercent24h: 0.31,
    high24h: 1.0915,
    low24h: 1.0850,
    volume24h: '$112B',
    prediction: 'NEUTRAL',
    confidenceScore: 58,
    targetProfitPercent: 1.5,
    stopLossPercent: -1.0,
    riskRewardRatio: 1.50,
    riskLevel: 'MEDIUM',
    keyDrivers: ['ECB Interest Rate Hold', 'US Inflation Cooling', 'Range-bound MACD'],
  },
  {
    id: 'btc',
    symbol: 'BTC/USD',
    name: 'Bitcoin',
    category: 'CRYPTO',
    price: 67450,
    change24h: 2340,
    changePercent24h: 3.59,
    high24h: 68100,
    low24h: 64900,
    volume24h: '$28.9B',
    prediction: 'BULLISH',
    confidenceScore: 86,
    targetProfitPercent: 6.8,
    stopLossPercent: -2.5,
    riskRewardRatio: 2.72,
    riskLevel: 'HIGH',
    keyDrivers: ['Spot ETF Net Inflow +$450M', 'Mining Difficulty All-Time High', 'Volume Surge'],
  },
  {
    id: 'oil',
    symbol: 'BRENT/OIL',
    name: 'Brent Crude Oil',
    category: 'COMMODITY',
    price: 82.4,
    change24h: -1.35,
    changePercent24h: -1.61,
    high24h: 84.1,
    low24h: 81.9,
    volume24h: '$14.2B',
    prediction: 'BEARISH',
    confidenceScore: 69,
    targetProfitPercent: 3.2,
    stopLossPercent: -1.5,
    riskRewardRatio: 2.13,
    riskLevel: 'MEDIUM',
    keyDrivers: ['US Inventory Build +3.2M bbl', 'OPEC+ Supply Quota Adjustment', 'Demand Moderation'],
  },
  {
    id: 'nasdaq',
    symbol: 'NASDAQ',
    name: 'Nasdaq 100 Index',
    category: 'INDEX',
    price: 19850.2,
    change24h: 245.8,
    changePercent24h: 1.25,
    high24h: 19920.0,
    low24h: 19580.4,
    volume24h: '$85.4B',
    prediction: 'BULLISH',
    confidenceScore: 83,
    targetProfitPercent: 4.5,
    stopLossPercent: -1.6,
    riskRewardRatio: 2.81,
    riskLevel: 'MEDIUM',
    keyDrivers: ['AI Chip demand surge', 'Big Tech Earnings Beat', 'Lower Yield Environment'],
  },
  {
    id: 'nvda',
    symbol: 'NVDA',
    name: 'NVIDIA Corporation',
    category: 'STOCK',
    price: 128.5,
    change24h: 4.8,
    changePercent24h: 3.88,
    high24h: 129.8,
    low24h: 123.1,
    volume24h: '$18.7B',
    prediction: 'BULLISH',
    confidenceScore: 89,
    targetProfitPercent: 7.2,
    stopLossPercent: -2.8,
    riskRewardRatio: 2.57,
    riskLevel: 'HIGH',
    keyDrivers: ['Blackwell Architecture Order Surge', 'Data Center Revenue +140%', 'Transformer AI momentum'],
  }
];

export function generateOHLCV(symbol: string, days: number = 60): OHLCVDataPoint[] {
  const points: OHLCVDataPoint[] = [];
  const baseAsset = INITIAL_ASSETS.find((a) => a.symbol === symbol) || INITIAL_ASSETS[0];
  let basePrice = baseAsset.price * 0.9;
  const now = new Date();

  for (let i = days; i >= 0; i--) {
    const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    const dateStr = date.toISOString().split('T')[0];

    const volatility = baseAsset.category === 'CRYPTO' ? 0.03 : 0.012;
    const randomPct = (Math.sin(i * 0.4) * 0.015) + ((Math.random() - 0.48) * volatility);
    
    const open = basePrice;
    const close = basePrice * (1 + randomPct);
    const high = Math.max(open, close) * (1 + Math.random() * volatility * 0.5);
    const low = Math.min(open, close) * (1 - Math.random() * volatility * 0.5);
    const volume = Math.floor((100000 + Math.random() * 500000) * (1 + Math.abs(randomPct) * 10));

    basePrice = close;

    points.push({
      timestamp: dateStr,
      open: parseFloat(open.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      close: parseFloat(close.toFixed(2)),
      volume,
    });
  }

  // Calculate technical indicators (SMA, EMA, RSI, MACD, Prediction Bounds)
  for (let i = 0; i < points.length; i++) {
    // 20 SMA
    if (i >= 19) {
      const slice = points.slice(i - 19, i + 1);
      const sum = slice.reduce((acc, curr) => acc + curr.close, 0);
      points[i].sma20 = parseFloat((sum / 20).toFixed(2));
    } else {
      points[i].sma20 = points[i].close;
    }

    // 20 EMA approximation
    if (i === 0) {
      points[i].ema20 = points[i].close;
    } else {
      const k = 2 / (20 + 1);
      points[i].ema20 = parseFloat(((points[i].close * k) + ((points[i - 1].ema20 || points[i - 1].close) * (1 - k))).toFixed(2));
    }

    // RSI approximation
    if (i >= 14) {
      let gains = 0;
      let losses = 0;
      for (let j = i - 13; j <= i; j++) {
        const diff = points[j].close - points[j - 1].close;
        if (diff >= 0) gains += diff;
        else losses += Math.abs(diff);
      }
      const avgGain = gains / 14;
      const avgLoss = losses / 14 || 0.001;
      const rs = avgGain / avgLoss;
      points[i].rsi = parseFloat((100 - (100 / (1 + rs))).toFixed(1));
    } else {
      points[i].rsi = 52;
    }

    // MACD
    points[i].macd = parseFloat(((points[i].close - (points[i].ema20 || points[i].close)) * 1.5).toFixed(2));
    points[i].macdSignal = parseFloat(((points[i].macd || 0) * 0.8).toFixed(2));

    // AI Prediction Projections for future days
    if (i >= points.length - 10) {
      const stepsAhead = i - (points.length - 10) + 1;
      const predictedGrowth = 1 + (0.004 * stepsAhead);
      const spread = 0.008 * stepsAhead * baseAsset.price;
      
      points[i].predictionMean = parseFloat((points[i].close * predictedGrowth).toFixed(2));
      points[i].predictionUpper = parseFloat((points[i].predictionMean + spread).toFixed(2));
      points[i].predictionLower = parseFloat((points[i].predictionMean - spread).toFixed(2));
    }
  }

  return points;
}

export function generateOrderBook(basePrice: number): OrderBook {
  const bids = [];
  const asks = [];
  let bidAccum = 0;
  let askAccum = 0;

  const tickSize = basePrice > 1000 ? 25 : basePrice > 100 ? 0.25 : 0.0005;

  for (let i = 1; i <= 8; i++) {
    const bidPrice = parseFloat((basePrice - i * tickSize).toFixed(2));
    const bidSize = Math.floor(200 + Math.random() * 1200);
    bidAccum += bidSize;
    bids.push({ price: bidPrice, size: bidSize, total: bidAccum });

    const askPrice = parseFloat((basePrice + i * tickSize).toFixed(2));
    const askSize = Math.floor(180 + Math.random() * 1100);
    askAccum += askSize;
    asks.push({ price: askPrice, size: askSize, total: askAccum });
  }

  return { bids, asks };
}

export const SAMPLE_FEATURE_WEIGHTS: FeatureWeight[] = [
  { category: 'Technical Indicators', featureName: 'RSI Momentum (14D)', value: '38.4 (Oversold)', sentiment: 'POSITIVE', impactWeight: 88 },
  { category: 'Technical Indicators', featureName: 'MACD Golden Cross', value: 'Histogram +1.42', sentiment: 'POSITIVE', impactWeight: 82 },
  { category: 'Statistical Features', featureName: 'Rolling Std Dev (20D)', value: '1.24% (Low Risk)', sentiment: 'POSITIVE', impactWeight: 75 },
  { category: 'Economic Indicators', featureName: 'Fed Rate Probability', value: '92% 25bps Cut', sentiment: 'POSITIVE', impactWeight: 94 },
  { category: 'Economic Indicators', featureName: 'BI 7-Day Reverse Repo', value: '6.25% Hold', sentiment: 'NEUTRAL', impactWeight: 68 },
  { category: 'Sentiment Score', featureName: 'News NLP Sentiment', value: '+0.78 (Strong Bullish)', sentiment: 'POSITIVE', impactWeight: 91 },
  { category: 'Sentiment Score', featureName: 'Social Media Velocity', value: '4,280 Posts/hr', sentiment: 'POSITIVE', impactWeight: 79 },
  { category: 'Volatility & Liquidity', featureName: 'ATR (Average True Range)', value: '142.5 Pts', sentiment: 'NEUTRAL', impactWeight: 65 },
  { category: 'Correlation Matrix', featureName: 'USD/IDR Inverse Correlation', value: '-0.84', sentiment: 'POSITIVE', impactWeight: 85 },
  { category: 'Pattern Recognition', featureName: 'Bullish Engulfing Candle', value: 'Detected 1D', sentiment: 'POSITIVE', impactWeight: 80 },
];

export const SAMPLE_ENSEMBLE_MODELS: ModelContribution[] = [
  { modelName: 'LSTM', task: 'Time Series Trend Prediction', prediction: 'BULLISH', confidence: 86, weight: 25, accuracy: 84.2 },
  { modelName: 'Transformer', task: 'Multi-Asset Pattern Recognition', prediction: 'BULLISH', confidence: 89, weight: 30, accuracy: 87.5 },
  { modelName: 'XGBoost', task: 'Non-Linear Feature Classification', prediction: 'BULLISH', confidence: 81, weight: 20, accuracy: 82.8 },
  { modelName: 'Random Forest', task: 'Macro & Fundamental Factor Analysis', prediction: 'NEUTRAL', confidence: 68, weight: 15, accuracy: 79.1 },
  { modelName: 'Bayesian Model', task: 'Uncertainty Estimation & Voting', prediction: 'BULLISH', confidence: 84, weight: 10, accuracy: 81.4 },
];

export const SECTOR_HEATMAP_DATA: SectorData[] = [
  { name: 'Financials', performance: 2.4, marketCap: 'Rp 3,450 T', sentiment: 'POSITIVE', topStock: 'BBCA (+2.2%)', size: 30 },
  { name: 'Technology', performance: 3.8, marketCap: 'Rp 820 T', sentiment: 'POSITIVE', topStock: 'GOTO (+4.1%)', size: 20 },
  { name: 'Energy & Mining', performance: -1.2, marketCap: 'Rp 1,120 T', sentiment: 'NEGATIVE', topStock: 'ADRO (-2.1%)', size: 18 },
  { name: 'Consumer Goods', performance: 0.6, marketCap: 'Rp 950 T', sentiment: 'NEUTRAL', topStock: 'ICBP (+1.1%)', size: 14 },
  { name: 'Healthcare', performance: 1.4, marketCap: 'Rp 320 T', sentiment: 'POSITIVE', topStock: 'KLBF (+1.8%)', size: 10 },
  { name: 'Infrastructure', performance: -0.4, marketCap: 'Rp 580 T', sentiment: 'NEUTRAL', topStock: 'TLKM (+0.2%)', size: 8 },
];

export const RECENT_NEWS: NewsItem[] = [
  {
    id: 'news-1',
    title: 'Fed Rate Cut Signal Elevates Southeast Asian Banking Equities',
    source: 'Bloomberg Terminal',
    timeAgo: '12m ago',
    impactStars: 5,
    sentiment: 'BULLISH',
    affectedAsset: 'BBCA / IHSG',
    summary: 'Federal Reserve officials signaled high confidence in reaching inflation targets, spurring foreign capital inflows into blue-chip Indonesian financial stocks.',
  },
  {
    id: 'news-2',
    title: 'Bank Indonesia Maintains Rate at 6.25% Amid Rupiah Strengthening',
    source: 'Reuters Financial',
    timeAgo: '45m ago',
    impactStars: 4,
    sentiment: 'BULLISH',
    affectedAsset: 'USD/IDR',
    summary: 'Bank Indonesia held benchmark interest rates steady while expressing optimism about capital account surpluses and sustained GDP growth.',
  },
  {
    id: 'news-3',
    title: 'NVIDIA Announces Record Data Center Chip Pre-orders for Q3',
    source: 'CNBC Markets',
    timeAgo: '1h ago',
    impactStars: 5,
    sentiment: 'BULLISH',
    affectedAsset: 'NVDA / NASDAQ',
    summary: 'Surging enterprise AI adoption drives demand for next-generation GPU servers, lifting tech index futures across global exchanges.',
  },
  {
    id: 'news-4',
    title: 'Crude Oil Inventories Surprise to the Upside with +3.2M Barrels',
    source: 'Energy Intelligence',
    timeAgo: '2h ago',
    impactStars: 3,
    sentiment: 'BEARISH',
    affectedAsset: 'BRENT/OIL',
    summary: 'EIA weekly report reveals unexpected crude build, placing mild downward pressure on energy sector equities.',
  }
];

export const MACRO_INDICATORS: MacroIndicator[] = [
  { name: 'US Fed Interest Rate', value: '5.25%', change: '-25 bps Expected', impact: 'BULLISH', nextRelease: '18 Aug 2026' },
  { name: 'BI 7-Day RR Rate', value: '6.25%', change: 'Unchanged', impact: 'BULLISH', nextRelease: '22 Aug 2026' },
  { name: 'Indonesia GDP Growth', value: '5.12% YoY', change: '+0.07% vs Prev', impact: 'BULLISH', nextRelease: '05 Sep 2026' },
  { name: 'Indonesia Inflation Rate', value: '2.51% YoY', change: '-0.12% MoM', impact: 'BULLISH', nextRelease: '01 Sep 2026' },
  { name: 'US CPI Inflation', value: '2.9% YoY', change: '-0.1% vs Exp', impact: 'BULLISH', nextRelease: '12 Aug 2026' },
];

export const SAMPLE_BACKTEST_RESULT: BacktestResult = {
  totalTrades: 342,
  winRatePercent: 78.4,
  profitFactor: 2.84,
  totalReturnPercent: 42.6,
  maxDrawdownPercent: 6.2,
  sharpeRatio: 2.45,
  equityCurve: [
    { date: 'Jan', equity: 10000, benchmark: 10000 },
    { date: 'Feb', equity: 10420, benchmark: 10120 },
    { date: 'Mar', equity: 10980, benchmark: 10080 },
    { date: 'Apr', equity: 11350, benchmark: 10320 },
    { date: 'May', equity: 12100, benchmark: 10450 },
    { date: 'Jun', equity: 12840, benchmark: 10720 },
    { date: 'Jul', equity: 13620, benchmark: 10950 },
    { date: 'Aug', equity: 14260, benchmark: 11100 },
  ],
};
