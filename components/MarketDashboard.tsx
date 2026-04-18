import React, { useEffect, useState } from 'react';
import { MarketData } from '../types';
import { TrendingUp, Users, Activity, ExternalLink, Globe, ArrowUpRight, BarChart2 } from 'lucide-react';

interface Props {
  data: MarketData;
}

const MarketDashboard: React.FC<Props> = ({ data }) => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
      {/* Trend Direction Card */}
      <div className={`bg-gradient-to-br from-[#0F1629]/90 to-slate-900/90 backdrop-blur-md p-8 rounded-3xl border border-white/5 shadow-2xl flex flex-col justify-between min-h-[260px] hover:border-blue-500/30 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${animate ? 'animate-slide-up' : 'opacity-0'}`}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-blue-500/10 transition-colors"></div>
        
        <div className="flex items-center justify-between mb-4 relative z-10">
            <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-600/20 rounded-2xl group-hover:bg-blue-600/30 transition-colors border border-blue-500/10">
                    <TrendingUp className="w-8 h-8 text-blue-400 group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="text-slate-300 font-bold text-lg">Trend Direction</h3>
            </div>
            {data.trendDirection === 'Rising' && <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_15px_#3b82f6] animate-pulse"></div>}
        </div>
        <div className="relative z-10">
            <div className="flex items-baseline gap-2 mb-4">
                <p className="text-5xl font-extrabold text-white tracking-tight">{data.trendDirection}</p>
                <ArrowUpRight className={`w-6 h-6 ${data.trendDirection === 'Rising' ? 'text-green-500' : 'text-slate-500'}`} />
            </div>
            <div className="inline-block px-4 py-2.5 rounded-xl bg-slate-800/50 border border-slate-700/50 text-slate-300 text-sm font-medium w-full">
                <span className="text-slate-400 block text-xs uppercase font-bold mb-1 tracking-wider">Seasonality</span>
                <span className="text-white font-semibold">{data.seasonalInfluence}</span>
            </div>
        </div>
      </div>

      {/* Buyer Activity Card */}
      <div className={`bg-gradient-to-br from-[#0F1629]/90 to-slate-900/90 backdrop-blur-md p-8 rounded-3xl border border-white/5 shadow-2xl flex flex-col justify-between min-h-[260px] hover:border-emerald-500/30 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${animate ? 'animate-slide-up delay-100' : 'opacity-0'}`}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-emerald-500/10 transition-colors"></div>
        
        <div className="flex items-center gap-4 mb-4 relative z-10">
            <div className="p-3 bg-emerald-600/20 rounded-2xl group-hover:bg-emerald-600/30 transition-colors border border-emerald-500/10">
                <Users className="w-8 h-8 text-emerald-400 group-hover:scale-110 transition-transform" />
            </div>
            <h3 className="text-slate-300 font-bold text-lg">Buyer Activity</h3>
        </div>
        <div className="relative z-10">
             <p className="text-5xl font-extrabold text-white mb-4 tracking-tight">{data.buyerActivity}</p>
             <div className="inline-block px-4 py-2.5 rounded-xl bg-slate-800/50 border border-slate-700/50 text-slate-300 text-sm font-medium w-full">
                <span className="text-slate-400 block text-xs uppercase font-bold mb-1 tracking-wider">Spending Behavior</span>
                <span className="text-white font-semibold">{data.spendingBehavior}</span>
            </div>
        </div>
      </div>

      {/* Market Demand Card */}
      <div className={`bg-gradient-to-br from-[#0F1629]/90 to-slate-900/90 backdrop-blur-md p-8 rounded-3xl border border-white/5 shadow-2xl flex flex-col justify-between min-h-[260px] hover:border-fuchsia-500/30 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${animate ? 'animate-slide-up delay-200' : 'opacity-0'}`}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-fuchsia-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-fuchsia-500/10 transition-colors"></div>

        <div className="flex items-center gap-4 mb-4 relative z-10">
            <div className="p-3 bg-fuchsia-600/20 rounded-2xl group-hover:bg-fuchsia-600/30 transition-colors border border-fuchsia-500/10">
                <Activity className="w-8 h-8 text-fuchsia-400 group-hover:scale-110 transition-transform" />
            </div>
            <h3 className="text-slate-300 font-bold text-lg">Market Demand</h3>
        </div>
        <div className="flex-1 flex flex-col justify-end relative z-10">
             <div className="flex justify-between items-end mb-3">
                <p className="text-5xl font-extrabold text-white tracking-tight">{data.demandScore}<span className="text-2xl text-slate-500 font-medium">/100</span></p>
                <span className={`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wide border ${data.demandScore > 70 ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'}`}>
                    {data.opportunityLevel}
                </span>
            </div>
            <div className="h-4 w-full bg-slate-800/50 rounded-full overflow-hidden border border-slate-700/50 relative">
                <div 
                    className={`h-full rounded-full relative overflow-hidden ${data.demandScore > 70 ? 'bg-gradient-to-r from-emerald-600 to-emerald-400' : data.demandScore > 40 ? 'bg-gradient-to-r from-yellow-600 to-yellow-400' : 'bg-gradient-to-r from-red-600 to-red-400'}`} 
                    style={{ width: animate ? `${data.demandScore}%` : '0%', transition: 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)' }}
                >
                    <div className="absolute inset-0 bg-white/20 animate-[shimmer_2s_infinite]"></div>
                </div>
            </div>
        </div>
      </div>
      
      {/* Sources - Full Width */}
      {data.sources.length > 0 && (
          <div className={`col-span-1 md:col-span-3 ${animate ? 'animate-fade-in delay-300' : 'opacity-0'}`}>
              <div className="flex items-center gap-2 mb-4 pl-2">
                  <Globe className="w-4 h-4 text-violet-400" />
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Verified Data Sources</p>
              </div>
              <div className="flex flex-wrap gap-4">
                  {data.sources.map((s, i) => (
                      <a key={i} href={s.uri} target="_blank" rel="noreferrer" className="group flex items-center gap-2 text-sm bg-[#0F1629] hover:bg-slate-800 border border-slate-800 hover:border-violet-500 text-slate-300 hover:text-white px-5 py-3 rounded-xl transition-all shadow-sm font-medium">
                          <ExternalLink className="w-3.5 h-3.5 text-violet-400 group-hover:scale-110 transition-transform" />
                          <span className="truncate max-w-[250px]">{s.title}</span>
                      </a>
                  ))}
              </div>
          </div>
      )}
    </div>
  );
};

export default MarketDashboard;