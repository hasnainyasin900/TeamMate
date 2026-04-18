import React, { useState, useMemo } from 'react';
import { PlatformMetric } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ReferenceLine } from 'recharts';
import { PieChart as PieIcon, BarChart3, TrendingUp, DollarSign, Target, MousePointerClick, Percent, Trophy, Award, AlignEndHorizontal, Zap, ChevronRight, Activity } from 'lucide-react';

interface Props {
  metrics: PlatformMetric[];
}

const COLORS = ['#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#3b82f6'];

const PerformanceCharts: React.FC<Props> = ({ metrics }) => {
  const [activeMetric, setActiveMetric] = useState<'ctr' | 'cpa' | 'cpc' | 'roas'>('roas');

  const sortedByROAS = useMemo(() => {
      return [...(metrics || [])].sort((a, b) => b.projectedROAS - a.projectedROAS);
  }, [metrics]);

  const winner = sortedByROAS[0];
  const runnerUp = sortedByROAS[1];

  if (!metrics || metrics.length === 0) return null;

  const CustomTooltip = ({ active, payload, label, formatter }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#0f172a]/95 border border-slate-700 p-4 rounded-xl shadow-2xl backdrop-blur-md">
          <p className="text-slate-300 font-bold mb-2 text-sm">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center gap-2 text-xs font-medium mb-1">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></div>
              <span className="text-slate-400">{entry.name}:</span>
              <span className="text-white font-bold">{formatter ? formatter(entry.value, entry.name) : entry.value}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-10 animate-fade-in">
        {/* TOP PANEL: Leaderboard & Winner Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 bg-[#0B0F19] rounded-[40px] p-8 lg:p-12 border border-white/5 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none group-hover:bg-emerald-500/10 transition-all duration-1000"></div>
                
                <div className="relative z-10 flex flex-col md:flex-row gap-12">
                    <div className="flex-1 space-y-6">
                        <div className="inline-flex items-center gap-2 bg-emerald-500/10 px-4 py-2 rounded-full border border-emerald-500/20">
                            <Trophy className="w-4 h-4 text-emerald-400" />
                            <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Efficiency Winner</span>
                        </div>
                        <h2 className="text-5xl lg:text-7xl font-black text-white leading-tight tracking-tighter">
                            {winner.platform}
                        </h2>
                        <div className="flex items-center gap-3 text-emerald-400 font-black text-xl italic uppercase tracking-tighter">
                            <TrendingUp className="w-6 h-6" /> {winner.projectedROAS}x Return on Spend
                        </div>
                        
                        <div className="p-6 bg-slate-900/50 rounded-3xl border border-white/5 backdrop-blur-sm">
                             <div className="flex items-center gap-2 text-slate-500 text-[10px] font-black uppercase tracking-widest mb-3">
                                 <Zap className="w-3.5 h-3.5" /> Strategy Tip
                             </div>
                             <p className="text-slate-300 text-sm leading-relaxed">
                                Allocate <span className="text-emerald-400 font-bold">{winner.spendPercentage}%</span> of your budget here. This platform offers the highest efficiency for your specific goal.
                             </p>
                        </div>
                    </div>

                    <div className="w-full md:w-64 flex flex-col gap-4">
                        <div className="bg-slate-900/40 rounded-[32px] p-8 border border-white/5 flex flex-col justify-center items-center text-center">
                             <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">OmniScore</div>
                             <div className="text-6xl font-black text-white mb-2">98</div>
                             <p className="text-[9px] text-emerald-500 font-bold uppercase tracking-tighter">Bullish Trend</p>
                        </div>
                        <div className="bg-slate-900/40 rounded-[32px] p-6 border border-white/5 flex items-center justify-between">
                             <span className="text-[10px] font-black text-slate-500 uppercase">Runner Up</span>
                             <span className="text-sm font-bold text-blue-400">{runnerUp.platform}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-6">
                <div className="bg-[#0B0F19] rounded-[40px] p-8 border border-white/5 shadow-2xl flex-1 flex flex-col justify-center text-center items-center">
                    <h3 className="text-slate-500 font-bold text-xs uppercase tracking-widest mb-6">Budget Allocation</h3>
                    <div className="relative w-40 h-40">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={metrics}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={55}
                                    outerRadius={75}
                                    paddingAngle={8}
                                    dataKey="spendPercentage"
                                    stroke="none"
                                    cornerRadius={8}
                                >
                                    {metrics.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <div className="text-xl font-black text-white">100%</div>
                            <div className="text-[8px] text-slate-500 font-black uppercase">Distribution</div>
                        </div>
                    </div>
                </div>
                
                <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-[32px] p-6 text-white shadow-xl shadow-indigo-600/20 group cursor-pointer hover:scale-[1.02] transition-transform">
                     <div className="flex justify-between items-center mb-4">
                        <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                            <Award className="w-5 h-5 text-white" />
                        </div>
                        <ChevronRight className="w-5 h-5 opacity-50 group-hover:translate-x-1 transition-transform" />
                     </div>
                     <h4 className="font-black uppercase tracking-tighter text-lg">Scalability Review</h4>
                     <p className="text-indigo-100 text-[11px] font-medium leading-tight">View deep analysis of market entry barriers and scaling milestones.</p>
                </div>
            </div>
        </div>

        {/* BOTTOM PANEL: Performance Drill-down */}
        <div className="bg-[#0B0F19] rounded-[48px] p-8 lg:p-12 border border-white/5 shadow-2xl">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-600/10 rounded-2xl border border-blue-500/20">
                        <Activity className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                        <h3 className="text-white font-black text-2xl tracking-tighter">Metric Deep Dive</h3>
                        <p className="text-slate-500 text-xs font-medium">Comparative KPI distribution (3D Optimized View)</p>
                    </div>
                </div>
                
                <div className="flex bg-slate-900/50 p-1.5 rounded-2xl border border-white/5 shadow-inner">
                    {[
                        { id: 'roas', label: 'ROAS', icon: <TrendingUp className="w-3.5 h-3.5" /> },
                        { id: 'ctr', label: 'CTR', icon: <MousePointerClick className="w-3.5 h-3.5" /> },
                        { id: 'cpa', label: 'CPA', icon: <Target className="w-3.5 h-3.5" /> },
                        { id: 'cpc', label: 'CPC', icon: <DollarSign className="w-3.5 h-3.5" /> }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveMetric(tab.id as any)}
                            className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${activeMetric === tab.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' : 'text-slate-500 hover:text-slate-200'}`}
                        >
                            {tab.icon} {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="h-[450px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart 
                        data={metrics} 
                        margin={{ top: 20, right: 30, left: 0, bottom: 20 }} 
                        barSize={60}
                    >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.1} />
                        <XAxis 
                            dataKey="platform" 
                            stroke="#475569" 
                            fontSize={11} 
                            fontWeight={800} 
                            axisLine={false} 
                            tickLine={false} 
                            dy={15} 
                        />
                        <YAxis stroke="#475569" fontSize={11} fontWeight={800} axisLine={false} tickLine={false} />
                        <Tooltip content={<CustomTooltip formatter={(val: any) => {
                            if (activeMetric === 'roas') return `${val}x`;
                            if (activeMetric === 'ctr') return `${val}%`;
                            if (activeMetric === 'cpa' || activeMetric === 'cpc') return `$${val}`;
                            return val;
                        }} />} cursor={{fill: 'rgba(255,255,255,0.02)', radius: 20}} />
                        <Bar 
                            dataKey={activeMetric === 'roas' ? 'projectedROAS' : activeMetric} 
                            fill="#3b82f6" 
                            radius={[15, 15, 0, 0]} 
                            animationDuration={1500}
                            animationEasing="ease-out"
                        >
                            {metrics.map((_, index) => (
                                <Cell 
                                    key={`cell-${index}`} 
                                    fill={COLORS[index % COLORS.length]} 
                                    opacity={0.9} 
                                    stroke={COLORS[index % COLORS.length]}
                                    strokeWidth={1}
                                />
                            ))}
                        </Bar>
                        {activeMetric === 'roas' && <ReferenceLine y={1.5} stroke="#f59e0b" strokeDasharray="5 5" label={{ value: 'BEP (1.5x)', position: 'top', fill: '#f59e0b', fontSize: 10, fontWeight: 900 }} />}
                    </BarChart>
                </ResponsiveContainer>
            </div>
            
            <div className="mt-8 pt-8 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-4">
                {metrics.map((m, i) => (
                    <div key={i} className="bg-slate-900/30 p-4 rounded-2xl border border-white/5">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }}></div>
                            <span className="text-[10px] font-black text-slate-500 uppercase truncate">{m.platform}</span>
                        </div>
                        <div className="text-xl font-black text-white">
                            {activeMetric === 'roas' ? `${m.projectedROAS}x` : activeMetric === 'ctr' ? `${m.ctr}%` : `$${activeMetric === 'cpa' ? m.cpa : m.cpc}`}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  );
};

export default PerformanceCharts;
