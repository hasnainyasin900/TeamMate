import React, { useState } from 'react';
import { analyzePage } from '../../services/geminiService';
import { PageAnalysis } from '../../types';
import { Globe, Search, Loader2, BarChart, Clock, Zap } from 'lucide-react';

const PageAnalyzer: React.FC = () => {
    const [url, setUrl] = useState('');
    const [analysis, setAnalysis] = useState<PageAnalysis | null>(null);
    const [loading, setLoading] = useState(false);

    const handleAnalyze = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!url) return;
        setLoading(true);
        try {
            const result = await analyzePage(url);
            setAnalysis(result);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto animate-fade-in space-y-10">
            <div className="bg-[#0F1629]/90 backdrop-blur-md rounded-3xl border border-white/5 shadow-2xl p-12 text-center">
                <div className="w-20 h-20 bg-emerald-500/10 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-emerald-500/20">
                    <Globe className="w-10 h-10 text-emerald-400" />
                </div>
                <h2 className="text-4xl font-extrabold text-white mb-4">Facebook Page Analyzer</h2>
                <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">Enter a Facebook Page URL to get a comprehensive audit, engagement metrics, and growth recommendations.</p>
                
                <form onSubmit={handleAnalyze} className="max-w-2xl mx-auto relative group">
                    <input 
                        type="url" 
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="Paste Facebook Page URL (e.g. facebook.com/brand)"
                        className="w-full bg-[#0B0F19] border border-slate-700 rounded-full pl-8 pr-20 py-6 text-white text-lg focus:border-emerald-500 outline-none shadow-xl transition-all focus:ring-4 focus:ring-emerald-500/10"
                    />
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="absolute right-3 top-3 bottom-3 bg-emerald-500 hover:bg-emerald-400 text-white w-14 rounded-full transition-all flex items-center justify-center shadow-lg hover:shadow-emerald-500/30"
                    >
                        {loading ? <Loader2 className="animate-spin w-6 h-6" /> : <Search className="w-6 h-6" />}
                    </button>
                </form>
            </div>

            {analysis && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in-up">
                    <div className="bg-[#0F1629] p-8 rounded-3xl border border-slate-800 hover:border-emerald-500/50 transition-colors">
                        <div className="flex items-center gap-3 mb-4 text-emerald-400">
                            <Zap className="w-6 h-6" />
                            <h3 className="font-bold text-lg">Page Health</h3>
                        </div>
                        <div className="text-6xl font-black text-white mb-2 tracking-tighter">{analysis.pageScore}<span className="text-2xl text-slate-600 font-medium">/100</span></div>
                        <p className="text-slate-400">Overall Performance Score</p>
                    </div>

                    <div className="bg-[#0F1629] p-8 rounded-3xl border border-slate-800 hover:border-blue-500/50 transition-colors">
                        <div className="flex items-center gap-3 mb-4 text-blue-400">
                            <BarChart className="w-6 h-6" />
                            <h3 className="font-bold text-lg">Engagement</h3>
                        </div>
                        <div className="text-3xl font-bold text-white mb-2">{analysis.engagementRate}</div>
                        <p className="text-slate-400">Estimated Interaction Rate</p>
                    </div>

                    <div className="bg-[#0F1629] p-8 rounded-3xl border border-slate-800 hover:border-purple-500/50 transition-colors">
                        <div className="flex items-center gap-3 mb-4 text-purple-400">
                            <Clock className="w-6 h-6" />
                            <h3 className="font-bold text-lg">Frequency</h3>
                        </div>
                        <div className="text-3xl font-bold text-white mb-2">{analysis.contentFrequency}</div>
                        <p className="text-slate-400">Posting Schedule</p>
                    </div>

                    <div className="md:col-span-3 bg-[#0F1629] p-10 rounded-3xl border border-slate-800">
                        <h3 className="text-2xl font-bold text-white mb-8">Growth Action Plan</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {(analysis.actionableTips || []).map((tip, i) => (
                                <div key={i} className="flex items-start gap-4 bg-[#0B0F19] p-6 rounded-2xl border border-slate-800">
                                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 font-bold">
                                        {i + 1}
                                    </div>
                                    <p className="text-slate-300 text-lg leading-relaxed">{tip}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PageAnalyzer;