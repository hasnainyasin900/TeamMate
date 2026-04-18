import React, { useState, useEffect } from 'react';
import { Currency, DiscoveredProduct, OpportunityAnalysis } from '../../types';
import { findBusinessPartners, fetchOpportunityAnalysis } from '../../services/geminiService';
import { Search, MapPin, Briefcase, DollarSign, Loader2, Handshake, ArrowLeft, BarChart2, Truck, Box, Target, ShieldAlert, Sparkles, TrendingUp, Lightbulb, Percent, X, Layers, ShoppingBag, Info, ExternalLink, ArrowUpRight, Zap, Clock } from 'lucide-react';
import ProductDiscoveryGrid from '../ProductDiscoveryGrid';

interface Props {
    currency: Currency;
    onAnalyzeProduct: (product: DiscoveredProduct, country: string, budget: string) => void;
}

const PartnerFinder: React.FC<Props> = ({ currency, onAnalyzeProduct }) => {
    const [view, setView] = useState<'SEARCH' | 'DETAIL'>('SEARCH');
    const [inputs, setInputs] = useState({
        industry: 'E-commerce',
        country: 'Pakistan',
        city: '',
        budget: '50000',
        interests: ''
    });
    const [loading, setLoading] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);
    const [results, setResults] = useState<DiscoveredProduct[] | null>(null);
    const [selectedProduct, setSelectedProduct] = useState<DiscoveredProduct | null>(null);
    const [deepAnalysis, setDeepAnalysis] = useState<OpportunityAnalysis | null>(null);
    const [analysisError, setAnalysisError] = useState<string | null>(null);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setResults(null);
        try {
            const data = await findBusinessPartners(
                inputs.country, 
                inputs.industry, 
                inputs.budget, 
                currency, 
                { city: inputs.city, interests: inputs.interests }
            );
            setResults(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const handleProductClick = async (product: DiscoveredProduct) => {
        setSelectedProduct(product);
        setView('DETAIL');
        setDeepAnalysis(null);
        setAnalysisError(null);
        setAnalyzing(true);
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        try {
            const analysis = await fetchOpportunityAnalysis(product.name, inputs.country);
            if (!analysis || Object.keys(analysis).length === 0) {
                setAnalysisError("Failed to aggregate deep market intel for this item. Try another product.");
            } else {
                setDeepAnalysis(analysis);
            }
        } catch (e) {
            console.error(e);
            setAnalysisError("Market research failed due to connection issues.");
        } finally {
            setAnalyzing(false);
        }
    };

    // Helper to prevent React error #31
    const safeRender = (value: any): string => {
        if (value === null || value === undefined) return '';
        if (typeof value === 'object') {
            if (Array.isArray(value)) return value.join(', ');
            return Object.entries(value)
                .map(([key, val]) => `${key}: ${val}`)
                .join('. ');
        }
        return String(value);
    };

    if (view === 'DETAIL' && selectedProduct) {
        return (
            <div className="fixed inset-0 z-[60] bg-[#020617] overflow-y-auto animate-fade-in custom-scrollbar">
                {/* Header Navigation */}
                <div className="sticky top-0 z-[70] bg-[#020617]/95 backdrop-blur-xl border-b border-white/5 px-6 lg:px-12 py-5 flex justify-between items-center shadow-2xl">
                    <div className="flex items-center gap-5">
                        <button 
                            onClick={() => setView('SEARCH')}
                            className="w-11 h-11 rounded-2xl bg-slate-900 flex items-center justify-center hover:bg-slate-800 transition-all border border-slate-800 shadow-xl group"
                        >
                            <ArrowLeft className="w-5 h-5 text-white group-hover:-translate-x-1 transition-transform" />
                        </button>
                        <div>
                            <h2 className="text-white font-black text-xl tracking-tighter leading-none mb-1">Deep Analysis Hub</h2>
                            <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">{selectedProduct.name}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button 
                            onClick={() => onAnalyzeProduct(selectedProduct, inputs.country, inputs.budget)}
                            className="px-8 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-black rounded-2xl shadow-2xl shadow-violet-600/20 transition-all flex items-center gap-3 text-sm uppercase tracking-widest"
                        >
                            <Sparkles className="w-5 h-5" />
                            Launch Strategy
                        </button>
                    </div>
                </div>

                <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-12 space-y-12">
                    {/* Hero Info */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        <div className="lg:col-span-8 space-y-8">
                            <div className="flex flex-wrap gap-3">
                                <span className="px-4 py-1.5 bg-violet-500/10 border border-violet-500/20 rounded-xl text-violet-400 text-[11px] font-black uppercase tracking-widest">{selectedProduct.category}</span>
                                <span className="px-4 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-[11px] font-black uppercase tracking-widest">{selectedProduct.demandLevel} Demand</span>
                            </div>
                            <h1 className="text-6xl lg:text-8xl font-black text-white tracking-tighter leading-none">{selectedProduct.name}</h1>
                            <p className="text-2xl text-slate-400 leading-relaxed max-w-3xl font-medium">{selectedProduct.description}</p>
                        </div>

                        <div className="lg:col-span-4 flex flex-col gap-6">
                            <div className="bg-[#0F1629] rounded-[40px] p-10 border border-white/5 shadow-2xl relative h-full flex flex-col justify-center text-center">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none"></div>
                                <div className="mx-auto p-5 bg-yellow-500/10 rounded-3xl border border-yellow-500/20 mb-6">
                                    <Lightbulb className="w-10 h-10 text-yellow-500" />
                                </div>
                                <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-tighter">Expert Verdict</h3>
                                <p className="text-slate-300 text-lg leading-relaxed italic font-medium">"{selectedProduct.expertTip}"</p>
                            </div>
                        </div>
                    </div>

                    {analyzing ? (
                        <div className="min-h-[500px] flex flex-col items-center justify-center space-y-8 bg-slate-900/20 rounded-[48px] border border-slate-800/50 animate-pulse border-dashed">
                            <div className="relative">
                                <div className="absolute inset-0 bg-cyan-500/20 blur-3xl animate-pulse"></div>
                                <Loader2 className="w-20 h-20 text-cyan-400 animate-spin relative z-10" />
                            </div>
                            <div className="text-center space-y-2">
                                <p className="text-cyan-200 font-black uppercase tracking-[0.3em] text-sm">Aggregating Cross-Channel Intelligence</p>
                                <p className="text-slate-500 text-xs font-bold">Scanning competitors, suppliers, and search trends...</p>
                            </div>
                        </div>
                    ) : analysisError ? (
                        <div className="bg-red-500/10 border border-red-500/30 p-12 rounded-[40px] text-center space-y-6">
                             <ShieldAlert className="w-16 h-16 text-red-500 mx-auto" />
                             <h3 className="text-2xl font-black text-white">Research Blocked</h3>
                             <p className="text-slate-400 max-w-md mx-auto">{analysisError}</p>
                             <button onClick={() => setView('SEARCH')} className="px-8 py-3 bg-white text-black font-black rounded-2xl uppercase tracking-widest text-xs">Back to Discovery</button>
                        </div>
                    ) : deepAnalysis ? (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 animate-fade-in">
                            <div className="lg:col-span-8 space-y-10">
                                <div className="bg-[#0F1629] p-12 rounded-[48px] border border-white/5 shadow-2xl relative group">
                                    <div className="absolute inset-0 bg-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-[48px] pointer-events-none"></div>
                                    <div className="flex items-center gap-4 mb-10">
                                        <div className="p-4 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                                            <BarChart2 className="w-8 h-8 text-blue-400" />
                                        </div>
                                        <div>
                                            <h3 className="text-3xl font-black text-white tracking-tighter">Growth Matrix</h3>
                                            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Market Demand Breakdown</p>
                                        </div>
                                    </div>
                                    <div className="prose prose-invert max-w-none">
                                        <p className="text-xl text-slate-300 leading-relaxed font-medium">{safeRender(deepAnalysis.marketDemandAnalysis)}</p>
                                    </div>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-12 border-t border-white/5">
                                        {Array.isArray(deepAnalysis.recentCampaignHighlights) && deepAnalysis.recentCampaignHighlights.map((highlight, i) => (
                                            <div key={i} className="bg-slate-900/50 p-6 rounded-[32px] border border-white/5 hover:border-violet-500/30 transition-all group/card">
                                                <div className="flex items-center gap-2 text-[10px] font-black text-violet-400 uppercase tracking-widest mb-4">
                                                    <Zap className="w-4 h-4" /> Market Angle {i+1}
                                                </div>
                                                <p className="text-sm text-slate-400 leading-relaxed font-medium italic group-hover/card:text-slate-200 transition-colors">"{safeRender(highlight)}"</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="bg-[#0F1629] p-10 rounded-[40px] border border-white/5 shadow-2xl flex flex-col">
                                        <div className="flex items-center gap-4 mb-8">
                                            <div className="p-3 bg-emerald-500/10 rounded-xl">
                                                <ShoppingBag className="w-6 h-6 text-emerald-400" />
                                            </div>
                                            <h3 className="text-2xl font-black text-white">Sourcing</h3>
                                        </div>
                                        <div className="space-y-8 flex-1">
                                            <div>
                                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Supplier Channels</p>
                                                <div className="flex flex-wrap gap-3">
                                                    {Array.isArray(deepAnalysis.sourcingInfo?.suppliers) && deepAnalysis.sourcingInfo.suppliers.map((s, idx) => (
                                                        <span key={idx} className="bg-white/5 text-slate-200 px-4 py-2 rounded-2xl border border-white/5 text-xs font-black flex items-center gap-2 hover:bg-emerald-500/10 hover:border-emerald-500/20 transition-all cursor-default">
                                                            <Truck className="w-4 h-4 text-emerald-500" /> {safeRender(s)}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/5">
                                                <div className="bg-slate-900/50 p-5 rounded-3xl">
                                                    <p className="text-[10px] font-black text-slate-500 uppercase mb-2">Unit Cost</p>
                                                    <p className="text-2xl font-black text-white">{safeRender(deepAnalysis.sourcingInfo?.estimatedCost)}</p>
                                                </div>
                                                <div className="bg-slate-900/50 p-5 rounded-3xl">
                                                    <p className="text-[10px] font-black text-slate-500 uppercase mb-2">Min. Order</p>
                                                    <p className="text-2xl font-black text-white">{safeRender(deepAnalysis.sourcingInfo?.recommendedMOQ)}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-[#0F1629] p-10 rounded-[40px] border border-white/5 shadow-2xl flex flex-col">
                                        <div className="flex items-center gap-4 mb-8">
                                            <div className="p-3 bg-red-500/10 rounded-xl">
                                                <ShieldAlert className="w-6 h-6 text-red-500" />
                                            </div>
                                            <h3 className="text-2xl font-black text-white">Risk Profile</h3>
                                        </div>
                                        <ul className="space-y-6 flex-1">
                                            {Array.isArray(deepAnalysis.marketEntryBarriers) && deepAnalysis.marketEntryBarriers.map((barrier, i) => (
                                                <li key={i} className="flex items-start gap-4">
                                                    <div className="w-10 h-10 rounded-2xl bg-slate-900 text-slate-500 flex items-center justify-center shrink-0 font-black text-sm border border-white/5">
                                                        {i + 1}
                                                    </div>
                                                    <p className="text-slate-300 text-base leading-snug font-medium pt-1.5">{safeRender(barrier)}</p>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <div className="lg:col-span-4 space-y-10">
                                <div className="bg-[#0F1629] p-10 rounded-[48px] border border-white/5 shadow-2xl h-full sticky top-[120px]">
                                    <div className="flex items-center gap-4 mb-10">
                                        <div className="p-3 bg-purple-600/10 rounded-xl">
                                            <Target className="w-8 h-8 text-purple-400" />
                                        </div>
                                        <h3 className="text-2xl font-black text-white">Ad Spy Report</h3>
                                    </div>
                                    <div className="space-y-10">
                                        {Array.isArray(deepAnalysis.competitors) && deepAnalysis.competitors.map((comp, i) => (
                                            <div key={i} className="pb-10 border-b border-white/5 last:border-0 last:pb-0 group/comp">
                                                <div className="flex justify-between items-center mb-4">
                                                    <h4 className="text-xl font-black text-white group-hover/comp:text-purple-400 transition-colors">{safeRender(comp.name)}</h4>
                                                    <span className="text-[10px] bg-white/5 text-slate-500 px-3 py-1.5 rounded-xl border border-white/5 uppercase font-black">Est. ${safeRender(comp.adSpend)}/mo</span>
                                                </div>
                                                <div className="flex flex-wrap gap-2 mb-6">
                                                    {Array.isArray(comp.channels) && comp.channels.map((ch, idx) => (
                                                        <span key={idx} className="text-[9px] bg-purple-500/10 text-purple-300 px-2 py-1 rounded-lg border border-purple-500/20 font-black tracking-widest">{safeRender(ch)}</span>
                                                    ))}
                                                </div>
                                                <div className="bg-slate-900/50 p-5 rounded-[24px] border border-white/5 mb-6">
                                                    <p className="text-xs font-black text-slate-600 uppercase mb-2">Strategy Hook</p>
                                                    <p className="text-sm text-slate-300 leading-relaxed font-medium italic">"{safeRender(comp.keyMessaging)}"</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <button 
                                        onClick={() => onAnalyzeProduct(selectedProduct, inputs.country, inputs.budget)}
                                        className="w-full mt-10 py-5 bg-white text-black font-black rounded-3xl hover:bg-slate-200 transition-all uppercase tracking-widest text-xs shadow-2xl"
                                    >
                                        Deploy Counter-Strategy
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : null}
                </div>
            </div>
        );
    }

    return (
        <div className="w-full animate-fade-in space-y-12">
             <div className="bg-[#0F1629]/95 backdrop-blur-3xl rounded-[48px] border border-white/5 shadow-2xl p-12 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-600/5 rounded-full blur-[160px] pointer-events-none group-hover:bg-cyan-600/10 transition-all duration-1000"></div>
                 
                 <div className="flex items-center gap-6 mb-12 border-b border-white/5 pb-10 relative z-10">
                     <div className="w-16 h-16 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-cyan-600/30">
                         <Handshake className="w-9 h-9" />
                     </div>
                     <div>
                        <h2 className="text-4xl font-black text-white tracking-tighter">Product Radar</h2>
                        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">High-Efficiency Trend Discovery Engine</p>
                     </div>
                 </div>

                 <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 relative z-10">
                     <div className="lg:col-span-6 group">
                         <label className="block text-cyan-400 font-black mb-4 ml-1 text-[11px] uppercase tracking-[0.2em]">Industry Category</label>
                         <div className="relative">
                             <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                                <Briefcase className="w-6 h-6 text-slate-600 group-focus-within:text-cyan-500 transition-colors" />
                             </div>
                             <input 
                                type="text" 
                                value={inputs.industry}
                                onChange={e => setInputs({...inputs, industry: e.target.value})}
                                className="w-full bg-[#0B0F19] border border-slate-800 rounded-3xl pl-16 pr-8 py-6 text-white text-lg font-bold focus:border-cyan-500 outline-none transition-all focus:ring-4 focus:ring-cyan-500/5 shadow-inner"
                                placeholder="e.g. Luxury Skincare, Pet Tech"
                             />
                         </div>
                     </div>
                     <div className="lg:col-span-6 group">
                         <label className="block text-cyan-400 font-black mb-4 ml-1 text-[11px] uppercase tracking-[0.2em]">Regional Market</label>
                         <div className="relative">
                             <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                                <MapPin className="w-6 h-6 text-slate-600 group-focus-within:text-cyan-500 transition-colors" />
                             </div>
                             <input 
                                type="text" 
                                value={inputs.country}
                                onChange={e => setInputs({...inputs, country: e.target.value})}
                                className="w-full bg-[#0B0F19] border border-slate-800 rounded-3xl pl-16 pr-8 py-6 text-white text-lg font-bold focus:border-cyan-500 outline-none transition-all focus:ring-4 focus:ring-cyan-500/5 shadow-inner"
                             />
                         </div>
                     </div>
                     <div className="lg:col-span-4 group">
                         <label className="block text-slate-500 font-black mb-4 ml-1 text-[11px] uppercase tracking-[0.2em]">City Filter</label>
                         <input 
                            type="text" 
                            value={inputs.city}
                            onChange={e => setInputs({...inputs, city: e.target.value})}
                            className="w-full bg-[#0B0F19] border border-slate-800 rounded-3xl px-8 py-6 text-white text-lg font-bold focus:border-cyan-500 outline-none transition-all shadow-inner"
                            placeholder="e.g. Dubai, London"
                         />
                     </div>
                     <div className="lg:col-span-4 group">
                         <label className="block text-slate-500 font-black mb-4 ml-1 text-[11px] uppercase tracking-[0.2em]">Est. Launch Budget ({currency})</label>
                         <div className="relative">
                             <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                                <DollarSign className="w-6 h-6 text-slate-600 group-focus-within:text-cyan-500 transition-colors" />
                             </div>
                             <input 
                                type="number" 
                                value={inputs.budget}
                                onChange={e => setInputs({...inputs, budget: e.target.value})}
                                className="w-full bg-[#0B0F19] border border-slate-800 rounded-3xl pl-16 pr-8 py-6 text-white text-lg font-bold focus:border-cyan-500 outline-none transition-all shadow-inner"
                             />
                         </div>
                     </div>
                     <div className="lg:col-span-4 group">
                         <label className="block text-slate-500 font-black mb-4 ml-1 text-[11px] uppercase tracking-[0.2em]">Niche Audience</label>
                         <input 
                            type="text" 
                            value={inputs.interests}
                            onChange={e => setInputs({...inputs, interests: e.target.value})}
                            className="w-full bg-[#0B0F19] border border-slate-800 rounded-3xl px-8 py-6 text-white text-lg font-bold focus:border-cyan-500 outline-none transition-all shadow-inner"
                            placeholder="e.g. Wellness Enthusiasts"
                         />
                     </div>
                     <div className="lg:col-span-12 pt-6">
                         <button 
                            type="submit" 
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-black text-xl py-7 rounded-[32px] transition-all flex items-center justify-center gap-4 shadow-2xl shadow-blue-600/30 group/btn active:scale-[0.98]"
                         >
                             {loading ? <Loader2 className="animate-spin w-8 h-8" /> : <Search className="w-7 h-7 group-hover/btn:scale-110 transition-transform" />}
                             Initiate Market Scan
                         </button>
                     </div>
                 </form>
             </div>

             {results && (
                 <ProductDiscoveryGrid 
                    products={results} 
                    onSelect={handleProductClick} 
                 />
             )}
        </div>
    );
};

export default PartnerFinder;