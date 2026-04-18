import React, { useState } from 'react';
import { generateAdImage, editAdImage } from '../services/geminiService';
import { Wand2, Edit, Loader2, Download, Image as ImageIcon, History, Sparkles, ChevronRight, X, Maximize2 } from 'lucide-react';

interface Props {
  suggestedPrompts: { prompt: string; ratio: string; style: string; placement: string }[];
}

interface HistoryItem {
  id: string;
  type: 'generated' | 'edited';
  url: string;
  prompt: string;
  timestamp: number;
}

const QUICK_EDITS = [
  { label: "Luxury Gold & Marble", prompt: "Make the background black marble with elegant gold accents, luxury product photography, cinematic lighting" },
  { label: "Crisp White Studio", prompt: "Place on a clean white podium, bright studio lighting, minimalist composition, 4k product shot" },
  { label: "Cyberpunk Neon", prompt: "Add vibrant neon blue and pink rim lighting, futuristic cyberpunk city background, high contrast" },
  { label: "Cozy Lifestyle", prompt: "Place on a wooden coffee table, warm sunlight filtering through window, cozy home atmosphere, depth of field" },
  { label: "UGC Selfie Style", prompt: "Make it look like a candid iPhone photo held by a hand, authentic UGC style, natural lighting" }
];

const CreativeStudio: React.FC<Props> = ({ suggestedPrompts }) => {
  const [activeTab, setActiveTab] = useState<'generate' | 'edit'>('generate');
  const [genPrompt, setGenPrompt] = useState('');
  const [editPrompt, setEditPrompt] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null); // Base64
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [resolution, setResolution] = useState<'1K' | '2K' | '4K'>('1K');
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const addToHistory = (url: string, prompt: string, type: 'generated' | 'edited') => {
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      type,
      url,
      prompt,
      timestamp: Date.now()
    };
    setHistory(prev => [newItem, ...prev]);
  };

  const handleGenerate = async () => {
    if (!genPrompt) return;
    setLoading(true);
    setResultImage(null);
    try {
      const img = await generateAdImage(genPrompt, resolution, aspectRatio);
      if (img) {
          setResultImage(img);
          addToHistory(img, genPrompt, 'generated');
          // Automatically select for editing to improve workflow
          if (activeTab === 'generate') {
             // Optional: Don't switch tabs, but make it available
          }
      } else {
        alert("Image generation returned no results. Please try a different prompt.");
      }
    } catch (e: any) {
      console.error(e);
      alert(`Failed to generate image: ${e.message || "Unknown error"}`);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = async () => {
    if (!selectedImage || !editPrompt) return;
    setLoading(true);
    setResultImage(null);
    try {
      const img = await editAdImage(selectedImage, editPrompt);
      if (img) {
          setResultImage(img);
          addToHistory(img, editPrompt, 'edited');
      } else {
        alert("Image editing returned no results. Please try again.");
      }
    } catch (e: any) {
      console.error(e);
      alert(`Failed to edit image: ${e.message || "Unknown error"}`);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
          setSelectedImage(reader.result as string);
          setResultImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const applyQuickEdit = (promptText: string) => {
      setEditPrompt(promptText);
  };

  return (
    <div className="bg-[#0F1629]/80 backdrop-blur-md rounded-3xl border border-white/5 shadow-2xl overflow-hidden flex flex-col h-full max-h-[850px]">
      {/* Tabs */}
      <div className="flex border-b border-white/5 shrink-0">
        <button
          onClick={() => setActiveTab('generate')}
          className={`flex-1 py-5 text-center font-bold text-sm uppercase tracking-wider transition-colors ${activeTab === 'generate' ? 'bg-slate-800/50 text-white border-b-2 border-violet-500' : 'text-slate-500 hover:text-white hover:bg-slate-800/30'}`}
        >
          <div className="flex items-center justify-center gap-2">
            <Wand2 className="w-4 h-4" /> Generate
          </div>
        </button>
        <button
          onClick={() => setActiveTab('edit')}
          className={`flex-1 py-5 text-center font-bold text-sm uppercase tracking-wider transition-colors ${activeTab === 'edit' ? 'bg-slate-800/50 text-white border-b-2 border-fuchsia-500' : 'text-slate-500 hover:text-white hover:bg-slate-800/30'}`}
        >
          <div className="flex items-center justify-center gap-2">
            <Edit className="w-4 h-4" /> AI Editor
          </div>
        </button>
      </div>

      <div className="p-8 overflow-y-auto custom-scrollbar flex-1">
        {activeTab === 'generate' ? (
          <div className="space-y-6">
             {/* Suggested Prompts */}
             {suggestedPrompts.length > 0 && (
                 <div className="bg-[#0B0F19] p-5 rounded-2xl border border-slate-800">
                     <div className="flex items-center gap-2 mb-4">
                        <Sparkles className="w-4 h-4 text-violet-400" />
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Winning Concepts (Select One)</p>
                     </div>
                     <div className="flex flex-col gap-3">
                         {suggestedPrompts.map((p, i) => (
                             <button 
                                key={i} 
                                onClick={() => { setGenPrompt(p.prompt); setAspectRatio(p.ratio || '1:1'); }} 
                                className="text-left text-xs bg-slate-900 hover:bg-slate-800 p-4 rounded-xl border border-slate-800 hover:border-violet-500 text-slate-300 hover:text-white transition-all group shadow-sm relative overflow-hidden"
                             >
                                 <div className="absolute top-2 right-2 flex gap-1">
                                    <span className="bg-violet-500/10 text-violet-400 text-[10px] font-bold px-1.5 py-0.5 rounded border border-violet-500/20">{p.style}</span>
                                    <span className="bg-slate-700 text-slate-300 text-[10px] font-bold px-1.5 py-0.5 rounded">{p.ratio}</span>
                                 </div>
                                 <span className="line-clamp-2 leading-relaxed mt-4">{p.prompt}</span>
                             </button>
                         ))}
                     </div>
                 </div>
             )}

            <div>
                <label className="block text-slate-400 text-sm mb-2 font-bold uppercase tracking-wide">Detailed Prompt</label>
                <textarea
                    value={genPrompt}
                    onChange={(e) => setGenPrompt(e.target.value)}
                    placeholder="Describe your winning ad creative (e.g., 'A floating sneaker, neon blue background, water splash effect')..."
                    className="w-full h-32 bg-[#0B0F19] border border-slate-700 rounded-2xl p-4 text-white focus:outline-none focus:border-violet-500 resize-none text-sm leading-relaxed transition-all focus:ring-2 focus:ring-violet-500/20"
                />
            </div>
            
            <div className="flex gap-4">
                <div className="flex-1">
                    <label className="block text-slate-400 text-xs uppercase font-bold mb-2">Aspect Ratio</label>
                    <select value={aspectRatio} onChange={(e) => setAspectRatio(e.target.value)} className="w-full bg-[#0B0F19] border border-slate-700 rounded-xl p-3 text-white text-sm focus:border-violet-500 outline-none">
                        <option value="1:1">Square (1:1)</option>
                        <option value="9:16">Story/Reel (9:16)</option>
                        <option value="4:5">Feed Portrait (4:5)</option>
                        <option value="16:9">Landscape (16:9)</option>
                    </select>
                </div>
                <div className="flex-1">
                    <label className="block text-slate-400 text-xs uppercase font-bold mb-2">Quality</label>
                    <select value={resolution} onChange={(e) => setResolution(e.target.value as any)} className="w-full bg-[#0B0F19] border border-slate-700 rounded-xl p-3 text-white text-sm focus:border-violet-500 outline-none">
                        <option value="1K">Standard (1K)</option>
                        <option value="2K">High (2K)</option>
                        <option value="4K">Ultra (4K)</option>
                    </select>
                </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading || !genPrompt}
              className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50 text-white font-bold py-5 rounded-2xl transition-all shadow-lg shadow-violet-500/20 flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />}
              Generate Creative
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {!selectedImage ? (
              <div className="border-2 border-dashed border-slate-700 rounded-2xl p-8 flex flex-col items-center justify-center text-slate-400 hover:border-fuchsia-500 hover:text-fuchsia-400 transition-all group bg-[#0B0F19] cursor-pointer relative h-48">
                 <ImageIcon className="w-10 h-10 mb-3 group-hover:scale-110 transition-transform" />
                 <span className="font-bold">Upload Image to Edit</span>
                 <span className="text-xs text-slate-500 mt-1">or select from history below</span>
                 <input type="file" accept="image/*" onChange={handleFileUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
              </div>
            ) : (
                <div className="relative group rounded-2xl overflow-hidden border border-slate-700 bg-black/40 shadow-lg">
                    <img src={selectedImage} alt="To Edit" className="w-full h-48 object-contain" />
                    <button 
                        onClick={() => setSelectedImage(null)} 
                        className="absolute top-2 right-2 bg-red-500/80 hover:bg-red-500 text-white p-2 rounded-xl opacity-0 group-hover:opacity-100 transition-all backdrop-blur-sm"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>
            )}
            
            <div>
                <label className="block text-slate-400 text-xs uppercase font-bold mb-2">Magic Edits (Context Aware)</label>
                <div className="flex flex-wrap gap-2 mb-3">
                    {QUICK_EDITS.map((edit, i) => (
                        <button
                            key={i}
                            onClick={() => applyQuickEdit(edit.prompt)}
                            className="text-xs bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 font-medium hover:border-fuchsia-500 hover:text-white"
                        >
                            <Sparkles className="w-3 h-3 text-fuchsia-400" />
                            {edit.label}
                        </button>
                    ))}
                </div>
                <textarea
                  value={editPrompt}
                  onChange={(e) => setEditPrompt(e.target.value)}
                  placeholder="Or describe changes (e.g., 'Make the background white and add a luxury feel with gold accents')..."
                  className="w-full h-24 bg-[#0B0F19] border border-slate-700 rounded-2xl p-4 text-white focus:outline-none focus:border-fuchsia-500 resize-none text-sm transition-all focus:ring-2 focus:ring-fuchsia-500/20"
                />
            </div>

             <button
              onClick={handleEdit}
              disabled={loading || !editPrompt || !selectedImage}
              className="w-full bg-gradient-to-r from-fuchsia-600 to-pink-600 hover:from-fuchsia-500 hover:to-pink-500 disabled:opacity-50 text-white font-bold py-5 rounded-2xl transition-all shadow-lg shadow-fuchsia-500/20 flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Edit className="w-5 h-5" />}
              Apply Magic Edits
            </button>
          </div>
        )}

        {resultImage && (
          <div className="mt-8 border-t border-white/5 pt-6 animate-fade-in-up">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-white font-bold flex items-center gap-2 text-sm uppercase tracking-wide">
                    <Sparkles className="w-4 h-4 text-emerald-400" /> Generated Result
                </h3>
                <div className="flex gap-2">
                    <button 
                        onClick={() => { setSelectedImage(resultImage); setActiveTab('edit'); }}
                        className="text-xs bg-slate-800 hover:bg-slate-700 text-white px-3 py-1.5 rounded-lg transition-colors border border-slate-700"
                    >
                        Edit This
                    </button>
                    <a href={resultImage} download="meta_creative.png" className="text-xs bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 shadow-lg shadow-blue-500/20">
                        <Download className="w-3 h-3" /> Save
                    </a>
                </div>
            </div>
            <div className="rounded-2xl overflow-hidden border border-slate-700 shadow-2xl relative group">
                <img src={resultImage} alt="Generated Result" className="w-full h-auto" />
            </div>
          </div>
        )}
      </div>

      {/* History Strip */}
      {history.length > 0 && (
          <div className="bg-[#0B0F19] p-4 border-t border-white/5 shrink-0">
              <div className="flex items-center gap-2 mb-3 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <History className="w-3 h-3" /> Session History
              </div>
              <div className="flex gap-3 overflow-x-auto custom-scrollbar pb-2">
                  {history.map((item) => (
                      <div 
                        key={item.id} 
                        onClick={() => { setResultImage(item.url); }}
                        className="shrink-0 w-16 h-16 rounded-xl border border-slate-800 overflow-hidden cursor-pointer hover:ring-2 hover:ring-violet-500 transition-all relative group"
                      >
                          <img src={item.url} className="w-full h-full object-cover" alt="History" />
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                              <Maximize2 className="w-4 h-4 text-white" />
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      )}
    </div>
  );
};

export default CreativeStudio;