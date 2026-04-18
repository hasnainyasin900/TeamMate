
import React, { useState } from 'react';
import { UserInputs } from '../types';
import { ArrowRight, Globe, DollarSign, ShoppingBag, Tag, Target, Sparkles, Check, MousePointer2, Zap } from 'lucide-react';

// --- Brand Icons ---

const FacebookLogo = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="#1877F2">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const InstagramLogo = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24">
    <defs>
      <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#f09433" />
        <stop offset="25%" stopColor="#e6683c" />
        <stop offset="50%" stopColor="#dc2743" />
        <stop offset="75%" stopColor="#cc2366" />
        <stop offset="100%" stopColor="#bc1888" />
      </linearGradient>
    </defs>
    <path fill="url(#ig-grad)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const TikTokLogo = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="white">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const GoogleLogo = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.6l-.02.14 3.53 2.71.25.03c2.18-2 3.45-4.96 3.45-8.3z"/>
    <path fill="#34A853" d="M12.255 24c3.24 0 5.95-1.07 7.94-2.9l-3.79-2.93c-1.07.72-2.45 1.15-4.15 1.15-3.2 0-5.91-2.16-6.88-5.07l-.14.01-3.67 2.82-.05.14c1.99 3.96 6.1 6.67 10.74 6.67z"/>
    <path fill="#FBBC05" d="M5.375 14.25c-.24-.72-.38-1.49-.38-2.25s.14-1.53.38-2.25l-.01-.15-3.67-2.82-.13.06c-.88 1.76-1.38 3.74-1.38 5.86s.5 4.1 1.38 5.86l3.81-2.96z"/>
    <path fill="#EA4335" d="M12.255 4.75c1.76 0 3.34.6 4.58 1.79l3.43-3.41C18.205 1.19 15.495 0 12.255 0 7.615 0 3.505 2.71 1.515 6.67l3.68 2.82c.97-2.91 3.68-5.07 6.88-5.07z"/>
  </svg>
);

const YouTubeLogo = () => (
   <svg className="w-8 h-8" viewBox="0 0 24 24" fill="#FF0000">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
   </svg>
);

const SnapchatLogo = () => (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="black">
        <path d="M12 2c-3.23 0-5.85 2.62-5.85 5.85 0 1.6.64 3.04 1.68 4.08.35.35.21.94-.28 1.11-1.3.44-2.2 1.5-2.2 2.76 0 .84.45 1.58 1.13 2.01.27.17.3.56.07.78-.65.61-1.28 1.05-2.07 1.1-.38.02-.48.4-.29.65.65.83 2.17 1.3 4 1.3 1.1 0 1.95-.23 2.53-.54.34-.18.75-.18 1.09 0 .58.31 1.43.54 2.53.54 1.83 0 3.35-.47 4-1.3.19-.25.09-.63-.29-.65-.79-.05-1.42-.49-2.07-1.1-.23-.22-.2-.61.07-.78.68-.43 1.13-1.17 1.13-2.01 0-1.26-.9-2.32-2.2-2.76-.49-.17-.63-.76-.28-1.11 1.04-1.04 1.68-2.48 1.68-4.08C17.85 4.62 15.23 2 12 2z"/>
    </svg>
);

const PLATFORMS = [
  { id: 'Meta (Facebook/Instagram)', label: 'Meta Ads', icon: <FacebookLogo />, activeColor: 'border-[#1877F2]', shadow: 'shadow-[#1877F2]/30', bg: 'bg-[#1877F2]/10' },
  { id: 'Instagram Reels', label: 'IG Reels', icon: <InstagramLogo />, activeColor: 'border-[#dc2743]', shadow: 'shadow-[#dc2743]/30', bg: 'bg-[#dc2743]/10' },
  { id: 'TikTok Ads', label: 'TikTok', icon: <TikTokLogo />, activeColor: 'border-[#00f2ea]', shadow: 'shadow-[#00f2ea]/30', bg: 'bg-[#00f2ea]/10' },
  { id: 'YouTube Ads', label: 'YouTube', icon: <YouTubeLogo />, activeColor: 'border-[#FF0000]', shadow: 'shadow-[#FF0000]/30', bg: 'bg-[#FF0000]/10' },
  { id: 'Google Search', label: 'G Search', icon: <GoogleLogo />, activeColor: 'border-[#4285F4]', shadow: 'shadow-[#4285F4]/30', bg: 'bg-[#4285F4]/10' },
  { id: 'Snapchat Ads', label: 'Snapchat', icon: <SnapchatLogo />, activeColor: 'border-[#FFFC00]', shadow: 'shadow-[#FFFC00]/30', bg: 'bg-[#FFFC00]/10' },
];

interface Props {
  onSubmit: (inputs: UserInputs, file: File | null) => void;
  isLoading: boolean;
}

const InputForm: React.FC<Props> = ({ onSubmit, isLoading }) => {
  const [inputs, setInputs] = useState<UserInputs>({
    country: 'United States',
    budget: '1000',
    productName: '',
    category: '',
    userGoal: 'Multi‑platform ads strategy',
    campaignObjective: 'Sales',
    platforms: ['Meta (Facebook/Instagram)']
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const togglePlatform = (id: string) => {
    setInputs(prev => {
      const exists = prev.platforms.includes(id);
      if (exists) {
        return { ...prev, platforms: prev.platforms.filter(p => p !== id) };
      } else {
        return { ...prev, platforms: [...prev.platforms, id] };
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(inputs, selectedFile);
  };

  return (
    <div className="bg-[#0F1629] rounded-3xl border border-slate-800 shadow-2xl overflow-hidden max-w-5xl mx-auto animate-fade-in relative group-hover:border-violet-500/30 transition-all">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-600/5 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="p-10 border-b border-slate-800 relative overflow-hidden bg-gradient-to-r from-[#0F1629] to-[#131b32]">
         <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3 flex items-center gap-4 relative z-10">
            <div className="p-3 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-2xl shadow-lg shadow-violet-600/20">
                <Sparkles className="w-6 h-6 text-white" />
            </div>
            Configure Campaign
         </h2>
         <p className="text-slate-400 text-lg pl-1 relative z-10">Enter details to generate a cross-platform ad strategy.</p>
      </div>

      <form onSubmit={handleSubmit} className="p-8 lg:p-12 space-y-12">
        
        {/* Platform Selection */}
        <div className="group">
           <label className="flex items-center gap-2 text-violet-300 font-bold mb-6 text-sm uppercase tracking-wide">
               <MousePointer2 className="w-4 h-4 text-violet-400" />
               Select Advertising Platforms
           </label>
           <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
              {PLATFORMS.map((p) => {
                  const isSelected = inputs.platforms.includes(p.id);
                  return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => togglePlatform(p.id)}
                        className={`relative flex items-center gap-4 p-5 rounded-2xl border-2 transition-all duration-300 group/btn h-20 hover:-translate-y-1 ${
                            isSelected 
                            ? `bg-[#0B0F19] ${p.activeColor} ${p.shadow} scale-[1.02] shadow-xl` 
                            : `bg-[#0B0F19] border-slate-800 hover:border-slate-600 hover:bg-slate-800/50`
                        }`}
                      >
                          {isSelected && <div className={`absolute inset-0 rounded-2xl opacity-10 ${p.bg}`}></div>}
                          <div className={`transition-transform duration-300 group-hover/btn:scale-110 shrink-0`}>
                              {p.icon}
                          </div>
                          <span className={`font-bold text-left leading-tight ${isSelected ? 'text-white' : 'text-slate-400 group-hover/btn:text-slate-200'}`}>{p.label}</span>
                          <div className={`absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white text-black flex items-center justify-center shadow-lg transform transition-all duration-300 ${isSelected ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
                              <Check className="w-4 h-4" />
                          </div>
                      </button>
                  );
              })}
           </div>
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="group relative">
            <label className="block text-violet-300 font-bold mb-3 ml-1 text-sm uppercase tracking-wide">Target Country</label>
            <div className="relative group/input">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                    <Globe className="h-5 w-5 text-slate-500 group-focus-within/input:text-violet-400 transition-colors" />
                </div>
                <input
                  type="text" name="country" value={inputs.country} onChange={handleChange} placeholder="e.g. United States, UK"
                  className="w-full bg-[#0B0F19] border border-slate-700 rounded-2xl pl-14 pr-6 py-5 text-white font-medium focus:outline-none input-premium transition-all shadow-inner"
                />
            </div>
          </div>

          <div className="group relative">
            <label className="block text-violet-300 font-bold mb-3 ml-1 text-sm uppercase tracking-wide">Monthly Budget</label>
            <div className="relative group/input">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                    <DollarSign className="h-5 w-5 text-slate-500 group-focus-within/input:text-violet-400 transition-colors" />
                </div>
                <input
                  type="number" name="budget" value={inputs.budget} onChange={handleChange} placeholder="e.g. 1000"
                  className="w-full bg-[#0B0F19] border border-slate-700 rounded-2xl pl-14 pr-6 py-5 text-white font-medium focus:outline-none input-premium transition-all shadow-inner"
                />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="group relative">
            <label className="block text-violet-300 font-bold mb-3 ml-1 text-sm uppercase tracking-wide">Product Name</label>
            <div className="relative group/input">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                    <ShoppingBag className="h-5 w-5 text-slate-500 group-focus-within/input:text-violet-400 transition-colors" />
                </div>
                <input
                  type="text" name="productName" placeholder="e.g. Lumina Skin Wand" value={inputs.productName} onChange={handleChange}
                  className="w-full bg-[#0B0F19] border border-slate-700 rounded-2xl pl-14 pr-6 py-5 text-white font-medium focus:outline-none input-premium transition-all shadow-inner"
                />
            </div>
          </div>

          <div className="group relative">
            <label className="block text-violet-300 font-bold mb-3 ml-1 text-sm uppercase tracking-wide">Category / Niche</label>
            <div className="relative group/input">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                    <Tag className="h-5 w-5 text-slate-500 group-focus-within/input:text-violet-400 transition-colors" />
                </div>
                <input
                  type="text" name="category" placeholder="e.g. Skincare, Tech" value={inputs.category} onChange={handleChange}
                  className="w-full bg-[#0B0F19] border border-slate-700 rounded-2xl pl-14 pr-6 py-5 text-white font-medium focus:outline-none input-premium transition-all shadow-inner"
                />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group relative">
               <label className="block text-violet-300 font-bold mb-3 ml-1 text-sm uppercase tracking-wide">Strategy Focus</label>
               <select name="userGoal" value={inputs.userGoal} onChange={handleChange} className="w-full bg-[#0B0F19] border border-slate-700 rounded-2xl px-6 py-5 text-white font-medium focus:outline-none input-premium transition-all cursor-pointer shadow-inner">
                 <option>Multi‑platform ads strategy</option>
                 <option>Winning product discovery</option>
                 <option>Deep product analysis</option>
                 <option>Creative performance improvement</option>
                 <option>Automated data + reporting setup</option>
               </select>
            </div>

            <div className="group relative">
               <label className="block text-violet-300 font-bold mb-3 ml-1 text-sm uppercase tracking-wide">Campaign Objective</label>
               <select name="campaignObjective" value={inputs.campaignObjective} onChange={handleChange} className="w-full bg-[#0B0F19] border border-slate-700 rounded-2xl px-6 py-5 text-white font-medium focus:outline-none input-premium transition-all cursor-pointer shadow-inner">
                 <option value="Sales">Sales (Conversions)</option>
                 <option value="Traffic">Traffic (Link Clicks)</option>
                 <option value="Awareness">Awareness (Reach)</option>
                 <option value="Leads">Leads (Forms/Calls)</option>
                 <option value="App Promotion">App Promotion</option>
                 <option value="Engagement">Engagement (Messages/Likes)</option>
               </select>
            </div>
        </div>

        <div className="pt-8">
            <button
              type="submit"
              disabled={isLoading || inputs.platforms.length === 0}
              className={`w-full bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 hover:from-violet-500 hover:to-pink-500 text-white font-bold text-xl py-6 rounded-2xl transition-all shadow-xl shadow-fuchsia-600/20 transform hover:-translate-y-1 flex items-center justify-center gap-3 relative overflow-hidden group/btn ${isLoading || inputs.platforms.length === 0 ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
                <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover/btn:animate-[shimmer_1.5s_infinite]"></div>
                {isLoading ? 'Processing Analysis...' : 'Generate Multi-Platform Strategy'}
                {!isLoading && <ArrowRight className="w-6 h-6 group-hover/btn:translate-x-1 transition-transform" />}
            </button>
        </div>
      </form>
    </div>
  );
};

export default InputForm;
