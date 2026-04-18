import React, { useState } from 'react';
import { UserInputs, AnalysisStatus, MarketData, ProductStrategy, DiscoveredProduct, Currency, ToolView } from './types';
import { fetchDeepStrategy, fetchMarketAnalysis } from './services/geminiService';
import InputForm from './components/InputForm';
import MarketDashboard from './components/MarketDashboard';
import StrategyReport from './components/StrategyReport';
import CreativeStudio from './components/CreativeStudio';
import ChatAssistant from './components/ChatAssistant';
import { 
    Activity, Target, Globe, Image as ImageIcon, Search, ChevronDown, 
    AlertCircle, ArrowLeft, Zap, Sparkles, CheckSquare, Layers, 
    Smartphone, TrendingUp, Cpu, Link as LinkIcon, Database, 
    Settings, ShieldCheck, Share2
} from 'lucide-react';
import PartnerFinder from './components/Tools/PartnerFinder';
import PostOptimizer from './components/Tools/PostOptimizer';
import PageAnalyzer from './components/Tools/PageAnalyzer';
import TaskManager from './components/Tools/TaskManager';
import AdPreview from './components/AdPreview';
import PerformanceCharts from './components/PerformanceCharts';

const App: React.FC = () => {
  const [currentTool, setCurrentTool] = useState<ToolView | 'HOME'>('HOME');
  const [currency, setCurrency] = useState<Currency>('USD');
  
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [marketData, setMarketData] = useState<MarketData | null>(null);
  const [strategy, setStrategy] = useState<ProductStrategy | null>(null);
  const [currentProductName, setCurrentProductName] = useState<string>("");
  const [activeAdIndex, setActiveAdIndex] = useState(0);

  const [connectedAPIs, setConnectedAPIs] = useState({
      tiktok: false,
      google: false,
      meta: false
  });

  const handleStartAnalysis = async (inputs: UserInputs, file: File | null) => {
    setMarketData(null);
    setStrategy(null);
    setCurrentProductName(inputs.productName || "Brand Product");
    setStatus(AnalysisStatus.LOADING_MARKET);
    
    try {
        const mData = await fetchMarketAnalysis(inputs.country, inputs.category || inputs.productName || 'General');
        setMarketData(mData);
        
        setStatus(AnalysisStatus.LOADING_STRATEGY);
        let base64Image: string | undefined = undefined;
        // Fix: Ensure file is actually a Blob/File before calling readAsDataURL
        if (file instanceof Blob) {
            base64Image = await new Promise((resolve) => {
                const reader = new FileReader();
                reader.onloadend = () => resolve(reader.result as string);
                reader.readAsDataURL(file);
            });
        }

        const strat = await fetchDeepStrategy({
            productName: inputs.productName,
            category: inputs.category,
            country: inputs.country,
            budget: inputs.budget,
            goal: inputs.userGoal,
            platforms: inputs.platforms
        }, currency, base64Image);
        
        setStrategy(strat);
        setStatus(AnalysisStatus.COMPLETE);
    } catch (e) {
        console.error("Analysis Failed:", e);
        setStatus(AnalysisStatus.ERROR);
    }
  };

  const handleProductSelect = (product: DiscoveredProduct, country: string, budget: string) => {
    setCurrentTool('STRATEGY_GENERATOR');
    handleStartAnalysis({
        productName: product.name,
        category: product.category,
        country: country,
        budget: budget,
        userGoal: 'Winning product discovery',
        platforms: ['Meta (Facebook/Instagram)', 'TikTok Ads', 'Google Search']
    }, null);
  };

  const renderIntegrations = () => (
      <div className="max-w-6xl mx-auto space-y-8 animate-fade-in pb-20">
          <div className="bg-[#0F1629] rounded-[40px] p-12 border border-white/5 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>
              <div className="relative z-10 text-center max-w-2xl mx-auto mb-16">
                  <h2 className="text-5xl font-black text-white mb-6 tracking-tighter">Unified Data Sync</h2>
                  <p className="text-slate-400 text-lg leading-relaxed">Connect your marketing accounts to enable automated reporting and AI-powered campaign optimization across all channels.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                      { id: 'meta', name: 'Meta Ads', icon: <Share2 className="w-8 h-8" />, color: 'from-blue-600 to-indigo-600', status: connectedAPIs.meta },
                      { id: 'tiktok', name: 'TikTok Ads', icon: <Smartphone className="w-8 h-8" />, color: 'from-cyan-500 to-blue-500', status: connectedAPIs.tiktok },
                      { id: 'google', name: 'Google Ads', icon: <Search className="w-8 h-8" />, color: 'from-red-500 to-pink-600', status: connectedAPIs.google }
                  ].map(api => (
                      <div key={api.id} className="bg-[#0B0F19] rounded-[32px] p-10 border border-slate-800 hover:border-slate-600 transition-all group flex flex-col items-center">
                          <div className={`w-20 h-20 bg-gradient-to-br ${api.color} rounded-3xl flex items-center justify-center text-white mb-8 shadow-2xl group-hover:scale-110 transition-transform`}>
                              {api.icon}
                          </div>
                          <h3 className="text-2xl font-black text-white mb-2">{api.name}</h3>
                          <p className="text-slate-500 text-sm mb-10 text-center">Sync audiences, creatives, and real-time ROAS data.</p>
                          <button 
                            onClick={() => setConnectedAPIs({...connectedAPIs, [api.id]: !api.status})}
                            className={`w-full py-4 rounded-2xl font-black uppercase text-xs tracking-widest transition-all ${api.status ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-white text-black hover:bg-slate-200 shadow-xl'}`}
                          >
                              {api.status ? '✓ Connected' : 'Connect Account'}
                          </button>
                      </div>
                  ))}
              </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-[#0F1629] p-10 rounded-[40px] border border-white/5 flex flex-col items-center text-center">
                  <Database className="w-12 h-12 text-blue-400 mb-6" />
                  <h3 className="text-2xl font-black text-white mb-4">Historical Benchmarks</h3>
                  <p className="text-slate-500 leading-relaxed">By connecting your APIs, we can pull the last 12 months of performance data to create more accurate scaling predictions.</p>
              </div>
              <div className="bg-[#0F1629] p-10 rounded-[40px] border border-white/5 flex flex-col items-center text-center">
                  <ShieldCheck className="w-12 h-12 text-emerald-400 mb-6" />
                  <h3 className="text-2xl font-black text-white mb-4">Secure & Private</h3>
                  <p className="text-slate-500 leading-relaxed">Your data is encrypted and used only for strategy generation. We never store raw customer data on our servers.</p>
              </div>
          </div>
      </div>
  );

  const renderToolContent = () => {
      switch(currentTool) {
          case 'API_INTEGRATIONS': return renderIntegrations();
          case 'PARTNER_FINDER': return <PartnerFinder currency={currency} onAnalyzeProduct={handleProductSelect} />;
          case 'POST_OPTIMIZER': return <PostOptimizer />;
          case 'PAGE_ANALYZER': return <PageAnalyzer />;
          case 'TASK_MANAGER': return <TaskManager />;
          case 'STRATEGY_GENERATOR':
              return (
                <div className="max-w-[1700px] mx-auto space-y-12">
                    {(status === AnalysisStatus.IDLE || status === AnalysisStatus.ERROR) && (
                        <div className="mt-4 animate-fade-in-up">
                            {status === AnalysisStatus.ERROR && (
                                <div className="bg-red-500/10 border border-red-500/50 text-red-200 p-4 rounded-xl mb-6 flex items-center justify-center gap-2">
                                    <AlertCircle className="w-5 h-5" />
                                    <span>Analysis Error. Check inputs and try again.</span>
                                </div>
                            )}
                            <InputForm onSubmit={handleStartAnalysis} isLoading={false} />
                        </div>
                    )}

                    {(status !== AnalysisStatus.IDLE && status !== AnalysisStatus.ERROR) && (
                        <div className="space-y-12 pb-20">
                            {marketData ? <MarketDashboard data={marketData} /> : (
                                <div className="h-64 glass-card rounded-[40px] flex flex-col items-center justify-center border border-white/5 animate-pulse">
                                    <Cpu className="w-12 h-12 text-violet-400 mb-4 animate-spin-slow" />
                                    <span className="text-xl text-violet-300 font-bold uppercase tracking-widest">Scanning Market Signals...</span>
                                </div>
                            )}
                            
                            {status === AnalysisStatus.COMPLETE && strategy && (
                                <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
                                    <div className="xl:col-span-8 space-y-10">
                                        <div className="bg-[#0F1629] p-8 rounded-[40px] border border-white/5 shadow-2xl">
                                            <div className="flex items-center gap-3 mb-8">
                                                <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400">
                                                    <Activity className="w-6 h-6" />
                                                </div>
                                                <div>
                                                    <h3 className="text-white font-black text-xl">Campaign KPI Dashboard</h3>
                                                    <p className="text-slate-500 text-sm">Real-time performance projections for {currentProductName}</p>
                                                </div>
                                            </div>
                                            <PerformanceCharts metrics={strategy.estimatedPerformance} />
                                        </div>
                                        <StrategyReport markdown={strategy.markdownReport} metrics={strategy.estimatedPerformance} />
                                    </div>

                                    <div className="xl:col-span-4 space-y-8 sticky top-28">
                                        <div className="bg-[#0F1629]/90 backdrop-blur-2xl p-8 rounded-[48px] border border-white/5 shadow-2xl">
                                            <div className="flex items-center justify-between mb-8">
                                                <h3 className="text-white font-black flex items-center gap-3 text-lg">
                                                    <Smartphone className="w-6 h-6 text-blue-400" /> Ad Simulator
                                                </h3>
                                                <div className="text-[10px] font-black bg-white/5 px-2 py-1 rounded text-slate-500 uppercase tracking-widest">Native View</div>
                                            </div>
                                            
                                            <div className="flex gap-2 overflow-x-auto pb-4 custom-scrollbar mb-6">
                                                {strategy.adMockups.map((m, i) => (
                                                    <button 
                                                        key={i} 
                                                        onClick={() => setActiveAdIndex(i)}
                                                        className={`px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase whitespace-nowrap transition-all border shrink-0 ${activeAdIndex === i ? 'bg-blue-600 border-blue-500 text-white shadow-xl shadow-blue-600/20 scale-105' : 'bg-slate-800 border-slate-700 text-slate-500 hover:text-white'}`}
                                                    >
                                                        {m.platform}
                                                    </button>
                                                ))}
                                            </div>

                                            <AdPreview 
                                                mockup={strategy.adMockups[activeAdIndex] || strategy.adMockups[0]} 
                                                productName={currentProductName} 
                                            />
                                        </div>

                                        <CreativeStudio suggestedPrompts={strategy.suggestedImagePrompts} />
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
              );
          default: return null;
      }
  };

  return (
    <div className="min-h-screen text-slate-100 bg-[#020617] selection:bg-violet-500/30">
        <nav className="border-b border-white/5 bg-[#020617]/95 backdrop-blur-3xl sticky top-0 z-[100] h-24 flex items-center">
            <div className="max-w-[1920px] mx-auto w-full px-8 lg:px-12 flex justify-between items-center">
                 <div className="flex items-center gap-5 cursor-pointer group" onClick={() => setCurrentTool('HOME')}>
                    <div className="w-14 h-14 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-2xl flex items-center justify-center shadow-2xl group-hover:rotate-6 transition-all duration-500">
                        <Zap className="text-white w-8 h-8 fill-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-white tracking-tighter">OmniGrowth <span className="text-violet-500">AI</span></h1>
                        <span className="text-[11px] text-slate-500 font-black tracking-[0.3em] uppercase block -mt-1">Creative Intelligence</span>
                    </div>
                 </div>

                 <div className="flex items-center gap-10">
                    <div className="hidden lg:flex items-center gap-8">
                        {[
                            { id: 'STRATEGY_GENERATOR', label: 'Scale Strategy' },
                            { id: 'PARTNER_FINDER', label: 'Product Radar' },
                            { id: 'POST_OPTIMIZER', label: 'Creative Audit' },
                            { id: 'API_INTEGRATIONS', label: 'API Connect' }
                        ].map((t: any) => (
                            <button 
                                key={t.id} 
                                onClick={() => setCurrentTool(t.id)}
                                className={`text-[11px] font-black uppercase tracking-widest transition-all ${currentTool === t.id ? 'text-white border-b border-white' : 'text-slate-500 hover:text-slate-300'}`}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>
                    <div className="h-10 w-px bg-white/5 hidden md:block"></div>
                    <div className="flex items-center gap-4">
                        <button onClick={() => setCurrentTool('API_INTEGRATIONS')} className="p-3 bg-slate-900 border border-slate-800 rounded-2xl text-slate-400 hover:text-white transition-all relative">
                            <LinkIcon className="w-5 h-5" />
                            {Object.values(connectedAPIs).some(v => v) && <div className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full border-2 border-slate-900 shadow-lg shadow-emerald-500/50"></div>}
                        </button>
                        <div className="w-12 h-12 bg-slate-800 rounded-2xl border border-white/5 flex items-center justify-center text-white font-black hover:bg-slate-700 transition-colors cursor-pointer">U</div>
                    </div>
                 </div>
            </div>
        </nav>

        <main className="max-w-[1920px] mx-auto px-8 lg:px-12 py-12">
            {currentTool === 'HOME' ? (
                <div className="flex flex-col items-center justify-center min-h-[75vh] animate-fade-in text-center relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl aspect-square bg-violet-600/5 rounded-full blur-[160px] pointer-events-none"></div>
                    
                    <div className="relative z-10 mb-20 space-y-6">
                        <div className="inline-flex items-center gap-2 bg-violet-500/10 px-6 py-3 rounded-full border border-violet-500/20 text-violet-400 text-xs font-black uppercase tracking-[0.2em] mb-4 shadow-xl">
                            <Sparkles className="w-4 h-4" /> Next-Gen Marketing Engine
                        </div>
                        <h2 className="text-7xl md:text-9xl font-black text-white tracking-tighter leading-[0.85] mb-8">
                            ORCHESTRATE <br/>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-500">GROWTH</span>
                        </h2>
                        <p className="text-slate-500 text-xl max-w-3xl mx-auto font-medium leading-relaxed">
                            Stop guessing. Start scaling. Our AI deep-scans your product, builds cross-platform hierarchies, and simulates native ad creatives for Meta, TikTok, and Google.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-7xl">
                        {[
                            { id: 'STRATEGY_GENERATOR', label: 'Scale Strategy', icon: <Target />, color: 'from-violet-600 to-indigo-600', desc: '12-Month Multi-Platform Roadmap' },
                            { id: 'API_INTEGRATIONS', label: 'API Sync', icon: <LinkIcon />, color: 'from-blue-500 to-cyan-500', desc: 'Native Ad Account Integrations' },
                            { id: 'POST_OPTIMIZER', label: 'Visual Audit', icon: <ImageIcon />, color: 'from-fuchsia-600 to-pink-600', desc: 'AI Creative Director Analysis' },
                            { id: 'PAGE_ANALYZER', label: 'Brand Scan', icon: <Globe />, color: 'from-emerald-500 to-teal-600', desc: 'Social Footprint Intelligence' }
                        ].map(tool => (
                            <div key={tool.id} onClick={() => setCurrentTool(tool.id as any)} className="group relative cursor-pointer h-full">
                                <div className={`absolute inset-0 bg-gradient-to-br ${tool.color} rounded-[48px] blur-3xl opacity-0 group-hover:opacity-10 transition-all duration-700`}></div>
                                <div className="relative bg-[#0F1629] border border-slate-800 rounded-[42px] p-12 h-full flex flex-col items-center hover:border-slate-600 transition-all duration-500 hover:-translate-y-2">
                                    <div className={`w-24 h-24 bg-gradient-to-br ${tool.color} rounded-3xl flex items-center justify-center mb-10 shadow-2xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                                        {React.cloneElement(tool.icon as React.ReactElement, { className: 'w-12 h-12 text-white' })}
                                    </div>
                                    <h3 className="text-2xl font-black text-white mb-3 tracking-tight">{tool.label}</h3>
                                    <p className="text-slate-500 text-sm font-medium">{tool.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <>
                    <button onClick={() => setCurrentTool('HOME')} className="mb-12 flex items-center gap-3 text-slate-500 hover:text-white transition-all group">
                        <div className="w-11 h-11 rounded-2xl bg-slate-900 flex items-center justify-center border border-slate-800 group-hover:scale-110 transition-transform shadow-xl"><ArrowLeft className="w-5 h-5" /></div>
                        <span className="text-sm font-black uppercase tracking-widest">Return to Command Hub</span>
                    </button>
                    {renderToolContent()}
                </>
            )}
        </main>
        <ChatAssistant />
    </div>
  );
};

export default App;
