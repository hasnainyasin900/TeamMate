import React from 'react';
import { DiscoveredProduct } from '../types';
import { ArrowRight, Trophy, DollarSign, Target, TrendingUp, Lightbulb, Percent, Tag, BarChart2, Sparkles } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';

interface Props {
    products: DiscoveredProduct[];
    onSelect: (product: DiscoveredProduct) => void;
}

const ProductDiscoveryGrid: React.FC<Props> = ({ products, onSelect }) => {
    return (
        <div className="space-y-8 animate-fade-in pb-20">
            <div className="flex items-center gap-4 mb-6">
                 <div className="p-3 bg-yellow-500/10 rounded-xl border border-yellow-500/20">
                    <Trophy className="w-8 h-8 text-yellow-500" />
                 </div>
                 <div>
                    <h2 className="text-3xl font-bold text-white">Winning Product Candidates</h2>
                    <p className="text-slate-400">AI-selected products with real-time Google Search performance data.</p>
                 </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {(products || []).map((p, i) => (
                    <div key={i} className="bg-[#0F1629] border border-slate-700/60 rounded-3xl p-6 hover:border-cyan-500 transition-all duration-300 shadow-xl hover:shadow-cyan-500/20 hover:-translate-y-2 group flex flex-col h-full cursor-pointer relative overflow-hidden" onClick={() => onSelect(p)}>
                        
                        {/* Glow effect */}
                        <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-cyan-500/10 transition-all"></div>

                        {/* Header: Category & Score */}
                        <div className="flex justify-between items-start mb-4 relative z-10">
                            <span className="bg-slate-800 text-cyan-300 text-[10px] font-bold px-3 py-1.5 rounded-full border border-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                                <Tag className="w-3 h-3" />
                                {p.category}
                            </span>
                            <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-sm bg-emerald-900/20 px-2.5 py-1 rounded-lg border border-emerald-500/20 shadow-sm">
                                <Target className="w-4 h-4" />
                                {p.confidenceScore}%
                            </div>
                        </div>
                        
                        {/* Product Info */}
                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors line-clamp-2 leading-tight">{p.name}</h3>
                        <p className="text-slate-400 text-sm mb-5 leading-relaxed line-clamp-2 min-h-[40px]">{p.description}</p>
                        
                        {/* Mini Trend Graph - EXACTLY 8 Months */}
                        <div className="relative z-0 mb-6 bg-slate-900/30 p-3 rounded-2xl border border-slate-800/50">
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center justify-between">
                                <span className="flex items-center gap-1"><TrendingUp className="w-3 h-3" /> 8-Month Growth</span>
                                <span className="text-emerald-400">Bullish</span>
                            </p>
                            <div className="h-20 w-full overflow-hidden">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={(p.trendHistory || []).slice(0, 8).map((val, idx) => ({ name: `M${idx+1}`, value: val }))}>
                                        <defs>
                                            <linearGradient id={`gradient-${i}`} x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.6}/>
                                                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <Tooltip 
                                            content={<></>} 
                                            cursor={{ stroke: '#06b6d4', strokeWidth: 1 }}
                                        />
                                        <Area 
                                            type="monotone" 
                                            dataKey="value" 
                                            stroke="#06b6d4" 
                                            fillOpacity={1} 
                                            fill={`url(#gradient-${i})`} 
                                            strokeWidth={3} 
                                            animationDuration={2000}
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Metrics Grid */}
                        <div className="grid grid-cols-2 gap-3 mb-6 relative z-10">
                            <div className="bg-slate-900/50 p-2.5 rounded-lg border border-slate-800/80">
                                <div className="text-[10px] text-slate-500 mb-1 flex items-center gap-1 uppercase tracking-wider font-bold"><DollarSign className="w-3 h-3" /> Retail</div>
                                <div className="text-xs font-bold text-white truncate">{p.pricePoint}</div>
                            </div>
                             <div className="bg-slate-900/50 p-2.5 rounded-lg border border-slate-800/80">
                                <div className="text-[10px] text-slate-500 mb-1 flex items-center gap-1 uppercase tracking-wider font-bold"><Percent className="w-3 h-3" /> Margin</div>
                                <div className="text-xs font-bold text-emerald-400 truncate">{p.profitMargin || '30%'}</div>
                            </div>
                        </div>

                        <div className="mt-auto relative z-10">
                            <button 
                                className="w-full bg-slate-800 hover:bg-cyan-600 text-white font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 border border-slate-700 hover:border-cyan-500 group-hover:translate-x-1"
                            >
                                Deep Analysis
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default ProductDiscoveryGrid;