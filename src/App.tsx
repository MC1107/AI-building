import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Shield, 
  Clock, 
  Cpu, 
  Globe, 
  BarChart3, 
  Search,
  Loader2,
  ChevronRight,
  AlertCircle,
  Newspaper,
  Activity,
  Zap,
  Info
} from 'lucide-react';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { getMarketAnalysis, MarketPrediction } from './services/geminiService';
import { cn } from './lib/utils';

// Mock historical data for visualization
const mockHistory = [
  { name: 'Mon', value: 4000 },
  { name: 'Tue', value: 3000 },
  { name: 'Wed', value: 2000 },
  { name: 'Thu', value: 2780 },
  { name: 'Fri', value: 1890 },
  { name: 'Sat', value: 2390 },
  { name: 'Sun', value: 3490 },
];

export default function App() {
  const [capital, setCapital] = useState<number>(10000);
  const [riskTolerance, setRiskTolerance] = useState<string>('Moderate');
  const [timeHorizon, setTimeHorizon] = useState<string>('Medium Term (3-5 years)');
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState<MarketPrediction | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'sentiment' | 'technical' | 'tech'>('overview');

  const handlePredict = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getMarketAnalysis(capital, riskTolerance, timeHorizon);
      setPrediction(data);
      setActiveTab('overview');
    } catch (err) {
      setError('Failed to fetch market analysis. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans selection:bg-orange-200">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
              <BarChart3 className="text-white w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">MarketPulse AI <span className="text-xs font-normal text-gray-400 ml-1">v2.0</span></h1>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-500">
            <button onClick={() => setActiveTab('overview')} className={cn("transition-colors", activeTab === 'overview' && "text-orange-600")}>Overview</button>
            <button onClick={() => setActiveTab('sentiment')} className={cn("transition-colors", activeTab === 'sentiment' && "text-orange-600")}>Sentiment</button>
            <button onClick={() => setActiveTab('technical')} className={cn("transition-colors", activeTab === 'technical' && "text-orange-600")}>Technical</button>
            <button onClick={() => setActiveTab('tech')} className={cn("transition-colors", activeTab === 'tech' && "text-orange-600")}>Tech Focus</button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar: Controls */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <Search className="w-5 h-5 text-orange-600" />
                Analysis Parameters
              </h2>
              
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                    Investment Capital ($)
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                      type="number" 
                      value={capital}
                      onChange={(e) => setCapital(Number(e.target.value))}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all outline-none"
                      placeholder="e.g. 10000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                    Risk Tolerance
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Low', 'Medium', 'High'].map((level) => (
                      <button
                        key={level}
                        onClick={() => setRiskTolerance(level)}
                        className={cn(
                          "py-2 px-1 text-xs font-medium rounded-lg border transition-all",
                          riskTolerance === level 
                            ? "bg-orange-50 border-orange-200 text-orange-700 ring-1 ring-orange-200" 
                            : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
                        )}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                    Time Horizon
                  </label>
                  <select 
                    value={timeHorizon}
                    onChange={(e) => setTimeHorizon(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all outline-none appearance-none"
                  >
                    <option>Short Term (0-1 year)</option>
                    <option>Medium Term (3-5 years)</option>
                    <option>Long Term (10+ years)</option>
                  </select>
                </div>

                <button 
                  onClick={handlePredict}
                  disabled={loading}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-4 rounded-xl transition-all shadow-lg shadow-orange-200 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Analyzing Market...
                    </>
                  ) : (
                    <>
                      Generate AI Prediction
                      <ChevronRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Market Pulse */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">Live Indicators</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">S&P 500</span>
                  <span className="text-sm font-mono font-bold text-green-600">+1.24%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">NASDAQ</span>
                  <span className="text-sm font-mono font-bold text-green-600">+2.10%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">VIX</span>
                  <span className="text-sm font-mono font-bold text-red-600">-4.5%</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-8">
            <AnimatePresence mode="wait">
              {!prediction && !loading && !error && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-3xl p-12 text-center border border-dashed border-gray-300"
                >
                  <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Zap className="w-10 h-10 text-orange-600 animate-pulse" />
                  </div>
                  <h2 className="text-2xl font-bold mb-2">Market Intelligence Dashboard</h2>
                  <p className="text-gray-500 max-w-md mx-auto">
                    Adjust your parameters and click generate. AI will process daily news, technical indicators, and sentiment to provide a clear prediction.
                  </p>
                </motion.div>
              )}

              {loading && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-6"
                >
                  <div className="h-64 bg-gray-200 animate-pulse rounded-3xl" />
                  <div className="grid grid-cols-2 gap-4">
                    <div className="h-32 bg-gray-200 animate-pulse rounded-2xl" />
                    <div className="h-32 bg-gray-200 animate-pulse rounded-2xl" />
                  </div>
                  <div className="h-48 bg-gray-200 animate-pulse rounded-3xl" />
                </motion.div>
              )}

              {error && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-red-50 border border-red-100 p-6 rounded-2xl flex items-center gap-4 text-red-700"
                >
                  <AlertCircle className="w-6 h-6 flex-shrink-0" />
                  <p>{error}</p>
                </motion.div>
              )}

              {prediction && (
                <motion.div 
                  key={activeTab}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-8"
                >
                  {/* Overview Tab */}
                  {activeTab === 'overview' && (
                    <div className="space-y-8">
                      <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-6">
                          <h2 className="text-2xl font-bold tracking-tight">Market Overview</h2>
                          <div className="flex items-center gap-2">
                            <span className="px-3 py-1 bg-orange-50 text-orange-700 text-[10px] font-bold rounded-full border border-orange-100">
                              AI PREDICTION
                            </span>
                          </div>
                        </div>
                        <div className="prose prose-orange max-w-none text-gray-600 leading-relaxed">
                          <ReactMarkdown>{prediction.marketOverview}</ReactMarkdown>
                        </div>
                        
                        <div className="mt-8 h-[250px] w-full">
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={mockHistory}>
                              <defs>
                                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#EA580C" stopOpacity={0.1}/>
                                  <stop offset="95%" stopColor="#EA580C" stopOpacity={0}/>
                                </linearGradient>
                              </defs>
                              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F0F0" />
                              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9CA3AF'}} />
                              <YAxis hide />
                              <Tooltip 
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                              />
                              <Area type="monotone" dataKey="value" stroke="#EA580C" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                            </AreaChart>
                          </ResponsiveContainer>
                        </div>
                      </section>

                      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {prediction.sectors.map((sector, idx) => (
                          <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-100 hover:border-orange-200 transition-colors">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-bold text-gray-900">{sector.name}</span>
                              {sector.sentiment === 'bullish' ? <TrendingUp className="w-4 h-4 text-green-500" /> : <TrendingDown className="w-4 h-4 text-red-500" />}
                            </div>
                            <p className="text-xs text-gray-500 line-clamp-2">{sector.prediction}</p>
                          </div>
                        ))}
                      </section>

                      <section className="bg-orange-50 border border-orange-100 rounded-3xl p-8">
                        <div className="flex items-center gap-3 mb-4">
                          <Shield className="w-6 h-6 text-orange-600" />
                          <h2 className="text-xl font-bold text-orange-900">Personalized Strategy</h2>
                        </div>
                        <div className="text-orange-800 leading-relaxed text-sm">
                          <ReactMarkdown>{prediction.personalizedAdvice}</ReactMarkdown>
                        </div>
                      </section>
                    </div>
                  )}

                  {/* Sentiment Tab */}
                  {activeTab === 'sentiment' && (
                    <div className="space-y-6">
                      <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-8">
                          <div className="flex items-center gap-3">
                            <Newspaper className="w-6 h-6 text-orange-600" />
                            <h2 className="text-2xl font-bold">Sentiment Analysis</h2>
                          </div>
                          <div className="text-right">
                            <div className="text-xs font-bold text-gray-400 uppercase mb-1">Overall Score</div>
                            <div className={cn(
                              "text-3xl font-mono font-bold",
                              prediction.sentimentAnalysis.overallScore > 0 ? "text-green-600" : "text-red-600"
                            )}>
                              {(prediction.sentimentAnalysis.overallScore * 100).toFixed(0)}%
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4">
                          {prediction.sentimentAnalysis.recentNews.map((news, idx) => (
                            <div key={idx} className="p-4 rounded-xl bg-gray-50 border border-gray-100 flex gap-4">
                              <div className={cn(
                                "w-1 h-auto rounded-full flex-shrink-0",
                                news.sentiment === 'positive' ? "bg-green-500" : news.sentiment === 'negative' ? "bg-red-500" : "bg-gray-400"
                              )} />
                              <div className="space-y-1">
                                <h4 className="font-bold text-sm text-gray-900">{news.headline}</h4>
                                <p className="text-xs text-gray-500">{news.impact}</p>
                                <span className={cn(
                                  "inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded",
                                  news.sentiment === 'positive' ? "bg-green-100 text-green-700" : news.sentiment === 'negative' ? "bg-red-100 text-red-700" : "bg-gray-200 text-gray-600"
                                )}>
                                  {news.sentiment}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>
                    </div>
                  )}

                  {/* Technical Tab */}
                  {activeTab === 'technical' && (
                    <div className="space-y-6">
                      <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                        <div className="flex items-center gap-3 mb-8">
                          <Activity className="w-6 h-6 text-orange-600" />
                          <h2 className="text-2xl font-bold">Technical Indicators</h2>
                        </div>

                        <div className="grid grid-cols-1 gap-6">
                          {prediction.technicalIndicators.map((tech, idx) => (
                            <div key={idx} className="p-6 rounded-2xl border border-gray-100 bg-gray-50/50">
                              <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-bold text-gray-900">{tech.asset}</h3>
                                <div className="flex gap-4">
                                  <div className="text-center">
                                    <div className="text-[10px] font-bold text-gray-400 uppercase">RSI</div>
                                    <div className={cn(
                                      "font-mono font-bold",
                                      tech.rsi > 70 ? "text-red-600" : tech.rsi < 30 ? "text-green-600" : "text-gray-900"
                                    )}>{tech.rsi}</div>
                                  </div>
                                </div>
                              </div>
                              
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div className="space-y-2">
                                  <div className="text-[10px] font-bold text-gray-400 uppercase flex items-center gap-1">
                                    <BarChart3 className="w-3 h-3" /> MACD Status
                                  </div>
                                  <div className="text-sm font-medium text-gray-700">{tech.macd}</div>
                                </div>
                                <div className="space-y-2">
                                  <div className="text-[10px] font-bold text-gray-400 uppercase flex items-center gap-1">
                                    <Globe className="w-3 h-3" /> Bollinger Bands
                                  </div>
                                  <div className="text-sm font-medium text-gray-700">{tech.bollingerBands}</div>
                                </div>
                              </div>

                              <div className="p-4 bg-white rounded-xl border border-gray-100 text-sm text-gray-600 italic">
                                <Info className="w-4 h-4 inline-block mr-2 text-orange-500" />
                                {tech.interpretation}
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>
                    </div>
                  )}

                  {/* Tech Focus Tab */}
                  {activeTab === 'tech' && (
                    <div className="space-y-6">
                      <section className="bg-[#1A1A1A] text-white rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600/10 blur-[100px] -mr-32 -mt-32" />
                        <div className="relative z-10">
                          <div className="flex items-center gap-3 mb-8">
                            <div className="p-2 bg-orange-600 rounded-lg">
                              <Cpu className="w-6 h-6 text-white" />
                            </div>
                            <h2 className="text-2xl font-bold">Technology Stocks to Watch</h2>
                          </div>

                          <div className="grid grid-cols-1 gap-4">
                            {prediction.techFocus.topStocks.map((stock, idx) => (
                              <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
                                <div className="flex items-center justify-between mb-4">
                                  <div className="flex items-center gap-3">
                                    <span className="text-xl font-mono font-bold text-orange-500">{stock.symbol}</span>
                                    <span className="text-sm font-medium text-gray-400">{stock.name}</span>
                                  </div>
                                  <div className="flex gap-2">
                                    <span className={cn(
                                      "text-[10px] font-bold uppercase px-2 py-1 rounded",
                                      stock.sentiment === 'positive' ? "bg-green-500/20 text-green-400" : stock.sentiment === 'negative' ? "bg-red-500/20 text-red-400" : "bg-gray-500/20 text-gray-400"
                                    )}>
                                      {stock.sentiment}
                                    </span>
                                    <span className="text-[10px] font-bold uppercase px-2 py-1 rounded bg-orange-500/20 text-orange-400">
                                      {stock.technicalSignal}
                                    </span>
                                  </div>
                                </div>
                                <p className="text-sm text-gray-300 leading-relaxed">{stock.reason}</p>
                              </div>
                            ))}
                          </div>

                          <div className="mt-8 pt-8 border-t border-white/10">
                            <h4 className="text-xs font-bold uppercase tracking-widest text-orange-500 mb-4">Strategic Analysis</h4>
                            <p className="text-gray-400 text-sm leading-relaxed italic">
                              {prediction.techFocus.analysis}
                            </p>
                          </div>
                        </div>
                      </section>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white mt-12 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-gray-400">
            &copy; 2026 MarketPulse AI. Advanced Sentiment & Technical Analysis Engine.
          </p>
        </div>
      </footer>
    </div>
  );
}
