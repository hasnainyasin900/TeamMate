
import React, { useState, useRef, useEffect } from 'react';
import { optimizePost } from '../../services/geminiService';
import { PostAnalysis, PostAnalysisPOI } from '../../types';
// Fixed: Added missing Settings and ExternalLink imports
import { 
    Image as ImageIcon, Upload, Loader2, CheckCircle, Layout, Tag, 
    Type, Eye, Palette, Copy, Check, MousePointerClick, Zap, Star, 
    List, AlignLeft, Heading, Info, BrainCircuit, Activity, 
    Target, Search, RefreshCw, Layers, ShieldAlert, Sparkles, 
    Globe, Languages, MousePointer2, TrendingUp, AlertCircle, MapPin,
    Settings, ExternalLink
} from 'lucide-react';

const PostOptimizer: React.FC = () => {
    const [image, setImage] = useState<string | null>(null);
    const [analysis, setAnalysis] = useState<PostAnalysis | null>(null);
    const [loading, setLoading] = useState(false);
    const [scanning, setScanning] = useState(false);
    const [copiedField, setCopiedField] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<'headlines' | 'variants' | 'native' | 'bullets'>('variants');
    const [hoveredPOI, setHoveredPOI] = useState<PostAnalysisPOI | null>(null);
    
    // User Config for Analysis
    const [config, setConfig] = useState({
        country: 'United States',
        languages: 'Spanish, Urdu'
    });

    const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result as string);
                setAnalysis(null);
                setScanning(false);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAnalyze = async () => {
        if (!image) return;
        setLoading(true);
        setScanning(true);
        try {
            const result = await optimizePost(image, config.country, config.languages);
            setAnalysis(result);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
            setTimeout(() => setScanning(false), 1500);
        }
    };

    const copyToClipboard = (text: string, fieldName: string) => {
        navigator.clipboard.writeText(text);
        setCopiedField(fieldName);
        setTimeout(() => setCopiedField(null), 2000);
    };

    const safeRender = (value: any): string => {
        if (value === null || value === undefined) return '';
        if (typeof value === 'object') {
            if (Array.isArray(value)) return value.join(', ');
            return Object.entries(value).map(([key, val]) => `${key}: ${val}`).join('. ');
        }
        return String(value);
    };

    const PsychologicalMetric = ({ label, value, color }: { label: string, value: number, color: string }) => (
        <div className="space-y-2">
            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                <span>{label}</span>
                <span className={`font-bold ${color}`}>{value}%</span>
            </div>
            <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5">
                <div 
                    className={`h-full rounded-full transition-all duration-[2000ms] ${color.replace('text', 'bg')}`}
                    style={{ width: `${value}%` }}
                />
            </div>
        </div>
    );

    return (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 animate-fade-in max-w-[1750px] mx-auto pb-40 px-4">
            {/* Left Column: Vision Lab & Input Config */}
            <div className="xl:col-span-5 space-y-8">
                
                {/* Configuration Panel */}
                <div className="bg-[#0F1629] rounded-[40px] border border-white/5 p-10 shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-violet-600/5 rounded-full blur-[80px] pointer-events-none"></div>
                    <h3 className="text-xl font-black text-white mb-8 flex items-center gap-3">
                        <Settings className="w-5 h-5 text-violet-400" />
                        Campaign Geography
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                <MapPin className="w-3 h-3" /> Target Country
                            </label>
                            <input 
                                type="text" 
                                value={config.country} 
                                onChange={(e) => setConfig({...config, country: e.target.value})}
                                className="w-full bg-[#0B0F19] border border-slate-800 rounded-2xl px-5 py-4 text-white font-bold focus:border-violet-500 outline-none transition-all shadow-inner text-sm"
                                placeholder="e.g. Pakistan, USA"
                            />
                        </div>
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                <Languages className="w-3 h-3" /> Native Languages
                            </label>
                            <input 
                                type="text" 
                                value={config.languages} 
                                onChange={(e) => setConfig({...config, languages: e.target.value})}
                                className="w-full bg-[#0B0F19] border border-slate-800 rounded-2xl px-5 py-4 text-white font-bold focus:border-violet-500 outline-none transition-all shadow-inner text-sm"
                                placeholder="e.g. Urdu, Arabic"
                            />
                        </div>
                    </div>
                </div>

                {/* Main Vision Hub */}
                <div className="bg-[#0F1629] rounded-[48px] border border-white/5 p-10 shadow-2xl sticky top-28 overflow-hidden">
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-fuchsia-600/5 rounded-full blur-[100px] pointer-events-none"></div>
                    
                    <div className="flex items-center justify-between mb-10 relative z-10">
                        <div className="flex items-center gap-4">
                            <div className="p-4 bg-fuchsia-600/10 rounded-[24px] border border-fuchsia-500/20 shadow-lg">
                                <BrainCircuit className="w-8 h-8 text-fuchsia-400" />
                            </div>
                            <div>
                                <h2 className="text-3xl font-black text-white tracking-tighter leading-none mb-1">Vision Lab</h2>
                                <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Psychological Performance Hub</p>
                            </div>
                        </div>
                    </div>
                    
                    {!image ? (
                        <div className="border-2 border-dashed border-slate-700/50 rounded-[40px] aspect-[4/5] flex flex-col items-center justify-center text-slate-400 hover:border-fuchsia-500 hover:bg-fuchsia-500/5 transition-all cursor-pointer relative bg-[#0B0F19] group/upload">
                            <div className="p-8 bg-slate-800 rounded-full mb-6 group-hover/upload:scale-110 transition-all shadow-2xl">
                                <Upload className="w-14 h-14 text-slate-500 group-hover/upload:text-fuchsia-400" />
                            </div>
                            <h3 className="text-2xl font-black text-white mb-2">Upload Creative</h3>
                            <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">Multi-Channel Diagnostic Scan</p>
                            <input type="file" accept="image/*" onChange={handleUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
                        </div>
                    ) : (
                        <div className="relative rounded-[40px] overflow-hidden border border-slate-800 shadow-2xl aspect-auto bg-black flex items-center justify-center min-h-[400px]">
                            <img src={image} alt="Upload" className="max-w-full h-auto object-contain" />
                            
                            {scanning && (
                                <div className="absolute inset-0 z-20 pointer-events-none">
                                    <div className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-transparent via-fuchsia-500 to-transparent shadow-[0_0_30px_#d946ef] animate-[scan_2s_ease-in-out_infinite]"></div>
                                    <div className="absolute inset-0 bg-fuchsia-500/10 animate-pulse"></div>
                                </div>
                            )}

                            {!scanning && analysis?.attentionPoints?.map((poi, i) => (
                                <div 
                                    key={i}
                                    onMouseEnter={() => setHoveredPOI(poi)}
                                    onMouseLeave={() => setHoveredPOI(null)}
                                    className={`absolute w-12 h-12 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 cursor-pointer z-30 transition-all group/poi ${poi.sentiment === 'positive' ? 'border-emerald-500 bg-emerald-500/10' : 'border-red-500 bg-red-500/10'}`}
                                    style={{ left: `${poi.x}%`, top: `${poi.y}%` }}
                                >
                                    <div className={`absolute inset-0 rounded-full animate-ping opacity-20 ${poi.sentiment === 'positive' ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className={`w-3 h-3 rounded-full ${poi.sentiment === 'positive' ? 'bg-emerald-500 shadow-[0_0_10px_#10b981]' : 'bg-red-500 shadow-[0_0_10px_#ef4444]'}`}></div>
                                    </div>
                                    
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-64 p-5 bg-slate-900/95 backdrop-blur-xl border border-white/10 rounded-[24px] shadow-2xl opacity-0 group-hover/poi:opacity-100 transition-all pointer-events-none z-50">
                                        <div className={`text-[10px] font-black uppercase tracking-widest mb-2 flex items-center gap-2 ${poi.sentiment === 'positive' ? 'text-emerald-400' : 'text-red-400'}`}>
                                            {poi.sentiment === 'positive' ? <CheckCircle className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                                            {poi.label}
                                        </div>
                                        <p className="text-xs text-slate-300 leading-relaxed font-medium">{poi.note}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="mt-10 space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-slate-900/50 p-6 rounded-3xl border border-white/5 text-center shadow-inner">
                                <span className="text-[10px] font-black text-slate-500 uppercase block mb-1">Visual Hook</span>
                                <span className="text-2xl font-black text-white">{analysis?.designScore || '--'}%</span>
                            </div>
                            <div className="bg-slate-900/50 p-6 rounded-3xl border border-white/5 text-center shadow-inner">
                                <span className="text-[10px] font-black text-slate-500 uppercase block mb-1">Tone Profile</span>
                                <span className="text-sm font-black text-blue-400 truncate block">{analysis?.toneOfVoice || '--'}</span>
                            </div>
                        </div>

                        <button 
                            onClick={handleAnalyze}
                            disabled={!image || loading}
                            className="w-full bg-gradient-to-r from-fuchsia-600 to-pink-600 hover:from-fuchsia-500 hover:to-pink-500 disabled:opacity-50 text-white font-black text-xl py-6 rounded-[32px] transition-all flex items-center justify-center gap-4 shadow-2xl shadow-fuchsia-600/30 group/btn"
                        >
                            {loading ? <Loader2 className="animate-spin w-7 h-7" /> : <Activity className="w-7 h-7 group-hover/btn:scale-110 transition-transform" />}
                            {loading ? 'Synthesizing Localization...' : 'Deploy Intelligence Scan'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Right Column: Copy Lab & Strategic Matrix */}
            <div className="xl:col-span-7 space-y-12">
                {analysis ? (
                    <div className="space-y-12 animate-fade-in-up pb-20">
                        
                        {/* Psychology Diagnostic */}
                        <div className="bg-[#0F1629] p-10 rounded-[48px] border border-white/5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-fuchsia-600 via-blue-600 to-emerald-600"></div>
                            <PsychologicalMetric label="Urgency" value={analysis.psychologyScores?.urgency || 0} color="text-fuchsia-400" />
                            <PsychologicalMetric label="Authority" value={analysis.psychologyScores?.authority || 0} color="text-emerald-400" />
                            <PsychologicalMetric label="Clarity" value={analysis.psychologyScores?.clarity || 0} color="text-blue-400" />
                            <PsychologicalMetric label="Empathy" value={analysis.psychologyScores?.empathy || 0} color="text-indigo-400" />
                        </div>

                        {/* Ad Copy Intelligence Suite */}
                        <div className="bg-[#0F1629] rounded-[48px] border border-white/5 overflow-hidden shadow-2xl">
                            <div className="p-10 border-b border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-slate-900/20">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-blue-600/10 rounded-2xl">
                                        <Languages className="w-6 h-6 text-blue-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black text-white tracking-tighter leading-none mb-1">Strategic Localization Lab</h3>
                                        <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Multi-Angle & Native Variations</p>
                                    </div>
                                </div>

                                <div className="flex bg-slate-900/80 p-1.5 rounded-[24px] border border-white/5">
                                    {[
                                        { id: 'variants', label: '5 High-Perf Angles', icon: <TrendingUp className="w-3.5 h-3.5" /> },
                                        { id: 'native', label: 'Native Localized', icon: <Globe className="w-3.5 h-3.5" /> },
                                        { id: 'headlines', label: 'Hooks', icon: <Zap className="w-3.5 h-3.5" /> }
                                    ].map(tab => (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id as any)}
                                            className={`px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${activeTab === tab.id ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
                                        >
                                            {tab.icon} {tab.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="p-10 min-h-[450px]">
                                {activeTab === 'variants' && (
                                    <div className="space-y-6 animate-fade-in">
                                        <div className="flex items-center gap-2 mb-4 bg-yellow-500/5 p-4 rounded-3xl border border-yellow-500/10">
                                            <Sparkles className="w-4 h-4 text-yellow-500" />
                                            <span className="text-[10px] font-black text-yellow-500/80 uppercase tracking-widest">Psychology-Based Conversion Variants</span>
                                        </div>
                                        <div className="grid grid-cols-1 gap-6">
                                            {(analysis.adCopyVariations || []).map((v, i) => {
                                                const angles = ["FOMO/Scarcity", "Storytelling", "Benefit-Driven", "Question-Based", "Social Proof"];
                                                return (
                                                    <div key={i} className="bg-slate-900/50 p-8 rounded-[40px] border border-white/5 group/copy relative hover:border-blue-500/30 transition-all shadow-xl">
                                                        <div className="flex justify-between items-start mb-6">
                                                            <div className="flex flex-col">
                                                                <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-1">Angle Type</span>
                                                                <span className="text-xs font-black bg-blue-500/10 text-blue-400 px-4 py-1.5 rounded-full uppercase border border-blue-500/20">{angles[i] || 'Angle'}</span>
                                                            </div>
                                                            <button onClick={() => copyToClipboard(v, `v_${i}`)} className="p-3 bg-white/5 rounded-2xl opacity-0 group-hover/copy:opacity-100 transition-all hover:bg-white/10">
                                                                {copiedField === `v_${i}` ? <Check className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5 text-slate-500" />}
                                                            </button>
                                                        </div>
                                                        <p className="text-slate-300 text-lg leading-relaxed font-medium italic">"{safeRender(v)}"</p>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'native' && (
                                    <div className="space-y-10 animate-fade-in">
                                        <div className="bg-blue-600/5 p-10 rounded-[48px] border border-blue-500/20 text-center relative overflow-hidden group/orig">
                                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover/orig:opacity-30 transition-opacity"><Globe className="w-20 h-20 text-blue-400" /></div>
                                            <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] mb-4">Base English Core</p>
                                            <p className="text-white text-xl font-bold italic leading-relaxed max-w-2xl mx-auto relative z-10">"{analysis.adCopy}"</p>
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            {(analysis.nativeTranslations || []).map((t, i) => (
                                                <div key={i} className="bg-slate-900/80 p-10 rounded-[48px] border border-white/5 relative group/trans shadow-2xl hover:border-indigo-500/30 transition-all">
                                                    <div className="flex justify-between items-center mb-8">
                                                        <h4 className="text-2xl font-black text-white flex items-center gap-4">
                                                            <div className="p-3 bg-indigo-600/10 rounded-2xl border border-indigo-500/20">
                                                                <Globe className="w-6 h-6 text-indigo-400" />
                                                            </div>
                                                            {t.language}
                                                        </h4>
                                                        <button onClick={() => copyToClipboard(t.text, `t_${i}`)} className="p-3 bg-white/5 rounded-2xl opacity-0 group-hover/trans:opacity-100 transition-all hover:bg-white/10">
                                                            {copiedField === `t_${i}` ? <Check className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5 text-slate-500" />}
                                                        </button>
                                                    </div>
                                                    <p className="text-xl text-slate-200 font-medium leading-relaxed italic border-t border-white/5 pt-8">"{t.text}"</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'headlines' && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
                                        {(analysis.headlineVariations || []).map((h, i) => (
                                            <div key={i} className="bg-slate-900/50 p-10 rounded-[40px] border border-white/5 flex justify-between gap-8 group/h shadow-xl hover:border-fuchsia-500/20 transition-all">
                                                <div className="space-y-4">
                                                    <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Hook Option {i+1}</span>
                                                    <p className="text-2xl font-black text-white leading-tight italic">"{safeRender(h)}"</p>
                                                </div>
                                                <button onClick={() => copyToClipboard(h, `h_${i}`)} className="shrink-0 p-3 bg-white/5 rounded-2xl opacity-0 group-hover/h:opacity-100 transition-all hover:bg-white/10 self-start">
                                                    {copiedField === `h_${i}` ? <Check className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5 text-slate-500" />}
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* CTA Strategy Hub */}
                        <div className="bg-[#0F1629] p-12 rounded-[56px] border border-white/5 shadow-2xl relative overflow-hidden group">
                            <div className="absolute inset-0 bg-indigo-600/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                            <div className="flex items-center gap-5 mb-12">
                                <div className="p-4 bg-indigo-600/10 rounded-2xl shadow-xl">
                                    <MousePointer2 className="w-8 h-8 text-indigo-400" />
                                </div>
                                <div>
                                    <h3 className="text-3xl font-black text-white tracking-tighter leading-none mb-1">Native CTA Matrix</h3>
                                    <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Platform-Optimized Conversion Triggers</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                                {(analysis.platformCtas || [
                                    { platform: 'Meta', cta: 'Shop Now' },
                                    { platform: 'TikTok', cta: 'Order Now' },
                                    { platform: 'Google Ads', cta: 'Learn More' }
                                ]).map((cta, i) => (
                                    <div key={i} className="bg-slate-900/80 p-8 rounded-[40px] border border-white/5 flex flex-col items-center text-center group/cta hover:scale-105 transition-transform">
                                        <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-6">{cta.platform}</span>
                                        <div className="bg-indigo-600 hover:bg-indigo-500 text-white w-full py-5 rounded-[24px] font-black text-sm uppercase tracking-widest shadow-2xl shadow-indigo-600/40 transition-all cursor-pointer flex items-center justify-center gap-3">
                                            {cta.cta}
                                            <ExternalLink className="w-4 h-4 opacity-50" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Creative Overhaul Sprints (Fix Strategic Pivots) */}
                        <div className="bg-[#0F1629] p-12 rounded-[56px] border border-white/5 shadow-2xl">
                             <div className="flex items-center gap-5 mb-12">
                                <div className="p-4 bg-orange-600/10 rounded-2xl shadow-xl">
                                    <RefreshCw className="w-8 h-8 text-orange-400" />
                                </div>
                                <div>
                                    <h3 className="text-3xl font-black text-white tracking-tighter leading-none mb-1">Strategic Overhaul Sprints</h3>
                                    <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Iterative Optimization Protocols</p>
                                </div>
                             </div>

                             <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                {analysis.pivotSuggestions?.map((pivot, i) => (
                                    <div key={i} className="bg-slate-900/30 p-10 rounded-[48px] border border-white/5 hover:border-orange-500/30 transition-all group/pivot shadow-xl">
                                        <div className="flex justify-between items-start mb-8">
                                            <div className="space-y-1">
                                                <span className="text-[9px] font-black text-orange-400/60 uppercase tracking-widest">Sprint Protocol {i+1}</span>
                                                <h4 className="text-2xl font-black text-white group-hover/pivot:text-orange-400 transition-colors leading-tight">{pivot.title}</h4>
                                            </div>
                                            <div className="w-12 h-12 bg-orange-500/10 rounded-2xl flex items-center justify-center text-orange-400 shadow-2xl">
                                                <TrendingUp className="w-6 h-6" />
                                            </div>
                                        </div>
                                        <div className="bg-black/30 p-8 rounded-[32px] border border-white/5 mb-8">
                                            <p className="text-[10px] font-black text-slate-600 uppercase mb-4 tracking-widest">Psychological Logic</p>
                                            <p className="text-sm text-slate-300 leading-relaxed font-medium italic">"{pivot.why}"</p>
                                        </div>
                                        <div className="flex items-center gap-4 p-5 bg-orange-500/5 rounded-2xl border border-orange-500/10 group-hover/pivot:bg-orange-500/10 transition-colors">
                                            <Zap className="w-5 h-5 text-orange-400 fill-orange-400 animate-pulse" />
                                            <p className="text-[11px] font-black text-orange-200 uppercase tracking-widest">Activate Sprint to V2 Asset</p>
                                        </div>
                                    </div>
                                ))}
                             </div>
                        </div>

                        {/* Search & Algorithmic Tag Engine */}
                        <div className="bg-[#0F1629] p-12 rounded-[56px] border border-white/5 shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none group-hover:bg-emerald-500/10 transition-all duration-1000"></div>
                            <div className="flex items-center gap-5 mb-10">
                                <div className="p-4 bg-emerald-600/10 rounded-2xl shadow-xl">
                                    <Tag className="w-8 h-8 text-emerald-400" />
                                </div>
                                <div>
                                    <h3 className="text-3xl font-black text-white tracking-tighter leading-none mb-1">Algorithmic Tag Engine</h3>
                                    <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Viral Reach & SEO Metadata</p>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-4 relative z-10">
                                {(analysis.tags || []).map((tag, i) => (
                                    <span key={i} className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-emerald-400 border border-slate-800 hover:border-emerald-500/50 rounded-[20px] text-xs font-black uppercase tracking-widest transition-all cursor-pointer shadow-lg hover:-translate-y-1">
                                        #{tag.replace('#', '')}
                                    </span>
                                ))}
                            </div>
                        </div>

                    </div>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-slate-800 bg-[#0F1629]/30 rounded-[72px] p-24 text-center relative overflow-hidden group min-h-[850px]">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-fuchsia-600/5 rounded-full blur-[140px] pointer-events-none group-hover:bg-blue-600/5 transition-colors duration-1000"></div>
                        <div className="w-32 h-32 bg-slate-800 rounded-[40px] flex items-center justify-center mb-12 shadow-2xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-700">
                            <Layers className="w-16 h-16 text-slate-600 group-hover:text-fuchsia-500" />
                        </div>
                        <h3 className="text-5xl font-black text-white mb-8 tracking-tighter">Strategist & Localizer Core</h3>
                        <p className="text-slate-500 text-2xl max-w-2xl mx-auto leading-relaxed font-medium">Configure your target geography and languages, then upload a creative to unlock our 5-angle copy suite and native translations.</p>
                        
                        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-4xl">
                            {['Psych Core Map', '5 Copy Angles', 'Localize Engine', 'Sprint Protocol'].map(tag => (
                                <div key={tag} className="px-8 py-5 bg-slate-900/50 border border-slate-800 rounded-[32px] text-xs font-black uppercase tracking-[0.2em] text-slate-600 shadow-2xl hover:text-slate-400 transition-colors">
                                    {tag}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
            
            <style>{`
                @keyframes scan {
                    0% { top: 0%; opacity: 0.2; }
                    50% { top: 100%; opacity: 1; }
                    100% { top: 0%; opacity: 0.2; }
                }
            `}</style>
        </div>
    );
};

export default PostOptimizer;
