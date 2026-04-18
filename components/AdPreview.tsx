
import React, { useState, useEffect, useRef } from 'react';
import { AdMockup } from '../types';
import { 
  MoreHorizontal, Heart, MessageCircle, Send, Bookmark, 
  Upload, ChevronLeft, ChevronRight, Play, SkipForward, Search, Globe, 
  ShieldCheck, Info, User, Volume2, ShoppingBag, Grid, ExternalLink, SkipBack,
  TrendingUp
} from 'lucide-react';

interface Props {
  mockup: AdMockup;
  productName?: string;
}

const AdPreview: React.FC<Props> = ({ mockup, productName = "Brand Product" }) => {
  const [activeImage, setActiveImage] = useState<string>('');
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [showSafeZones, setShowSafeZones] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [isSkipped, setIsSkipped] = useState(false);

  useEffect(() => {
    const prompt = mockup.visualDescription || mockup.headline || productName;
    const encoded = encodeURIComponent(prompt);
    setActiveImage(`https://image.pollinations.ai/prompt/${encoded}?width=1080&height=1350&nologo=true&seed=${Math.floor(Math.random() * 1000)}`);
    
    // Reset video states on change
    setVideoProgress(0);
    setIsSkipped(false);
  }, [mockup.visualDescription, productName, mockup.format]);

  useEffect(() => {
    const interval = setInterval(() => {
        setVideoProgress(prev => (prev < 100 ? prev + 0.5 : 0));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setActiveImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const getCarouselImage = (index: number) => {
    const item = mockup.carouselItems?.[index];
    const prompt = item?.imagePrompt || mockup.visualDescription || productName;
    return `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1080&height=1080&nologo=true&seed=${index + 55}`;
  };

  // --- PLATFORM RENDERERS ---

  // Fix: Implemented renderMetaCarousel to fix error on line 222
  const renderMetaCarousel = () => (
    <div className="bg-white flex flex-col w-full h-full text-black font-sans overflow-hidden">
      <div className="p-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden"><img src={`https://api.dicebear.com/7.x/initials/svg?seed=${productName}`} alt="Profile" /></div>
          <div><div className="text-[12px] font-bold leading-none">{productName}</div><div className="text-[10px] text-slate-500">Sponsored</div></div>
        </div>
        <MoreHorizontal className="text-slate-400 w-4 h-4" />
      </div>
      <div className="px-3 pb-2 text-[12px] line-clamp-2">{mockup.primaryText}</div>
      <div className="relative aspect-square bg-slate-100 group">
        <img src={getCarouselImage(carouselIndex)} className="w-full h-full object-cover" alt="Carousel Item" />
        <div className="absolute inset-y-0 left-0 flex items-center px-1">
            <button onClick={() => setCarouselIndex(prev => Math.max(0, prev - 1))} className="p-1 bg-white/80 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"><ChevronLeft className="w-4 h-4" /></button>
        </div>
        <div className="absolute inset-y-0 right-0 flex items-center px-1">
            <button onClick={() => setCarouselIndex(prev => Math.min((mockup.carouselItems?.length || 3) - 1, prev + 1))} className="p-1 bg-white/80 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"><ChevronRight className="w-4 h-4" /></button>
        </div>
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {(mockup.carouselItems || [1, 2, 3]).map((_, i) => (
                <div key={i} className={`w-1.5 h-1.5 rounded-full ${i === carouselIndex ? 'bg-blue-500' : 'bg-white/50'}`}></div>
            ))}
        </div>
      </div>
      <div className="p-3 bg-white flex justify-between items-center border-t border-slate-100">
        <div className="flex-1 min-w-0 pr-4">
          <div className="text-[9px] text-slate-500 uppercase font-black">BRAND.COM</div>
          <div className="text-[13px] font-bold truncate">{mockup.carouselItems?.[carouselIndex]?.headline || mockup.headline}</div>
        </div>
        <button className="bg-slate-100 px-4 py-2 rounded text-[11px] font-bold uppercase shrink-0">{mockup.cta}</button>
      </div>
    </div>
  );

  // Fix: Implemented renderMetaCollection to fix error on line 223
  const renderMetaCollection = () => (
    <div className="bg-white flex flex-col w-full h-full text-black font-sans overflow-hidden">
      <div className="p-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden"><img src={`https://api.dicebear.com/7.x/initials/svg?seed=${productName}`} alt="Profile" /></div>
          <div><div className="text-[12px] font-bold leading-none">{productName}</div><div className="text-[10px] text-slate-500">Sponsored</div></div>
        </div>
        <MoreHorizontal className="text-slate-400 w-4 h-4" />
      </div>
      <div className="px-3 pb-2 text-[12px] line-clamp-1">{mockup.primaryText}</div>
      <div className="aspect-square bg-slate-100">
        <img src={activeImage} className="w-full h-full object-cover" alt="Collection Hero" />
      </div>
      <div className="grid grid-cols-3 gap-0.5 mt-0.5">
          {[1, 2, 3].map(i => (
              <div key={i} className="aspect-square bg-slate-200">
                  <img src={`https://image.pollinations.ai/prompt/${encodeURIComponent(mockup.headline)}?width=400&height=400&nologo=true&seed=${i + 99}`} className="w-full h-full object-cover" alt={`Collection Item ${i}`} />
              </div>
          ))}
      </div>
      <div className="p-3 bg-white flex justify-between items-center border-t border-slate-100">
        <div className="flex-1 min-w-0 pr-4">
          <div className="text-[13px] font-bold truncate">{mockup.headline}</div>
        </div>
        <button className="bg-slate-100 px-4 py-2 rounded text-[11px] font-bold uppercase shrink-0">{mockup.cta}</button>
      </div>
    </div>
  );

  // Fix: Implemented renderGoogleDisplay to fix error on line 225
  const renderGoogleDisplay = () => (
    <div className="bg-white border border-slate-200 p-4 flex flex-col items-center justify-center text-center h-full w-full font-sans">
        <div className="w-full aspect-square bg-slate-100 rounded-lg overflow-hidden mb-4 shadow-sm">
            <img src={activeImage} className="w-full h-full object-cover" alt="Display Ad" />
        </div>
        <h4 className="text-black font-bold text-sm mb-2 leading-tight">{mockup.headline}</h4>
        <p className="text-slate-500 text-[11px] mb-4 line-clamp-2 leading-relaxed">{mockup.primaryText}</p>
        <button className="w-full bg-[#4285F4] text-white text-xs font-bold py-3 rounded shadow-md hover:bg-blue-600 transition-colors uppercase tracking-wider">
            {mockup.cta}
        </button>
    </div>
  );

  const renderTikTokSpark = () => (
    <div className="relative aspect-[9/16] bg-black w-full h-full overflow-hidden text-white font-sans">
      <img src={activeImage} className="w-full h-full object-cover opacity-80" alt="TikTok Spark" />
      
      {/* Spark Ad Badge */}
      <div className="absolute top-12 left-4 bg-black/40 backdrop-blur-md border border-white/20 px-2 py-1 rounded flex items-center gap-1.5 z-20">
        <div className="w-2 h-2 bg-[#FE2C55] rounded-full animate-pulse"></div>
        <span className="text-[10px] font-bold">SPARK AD</span>
      </div>

      <div className="absolute right-3 bottom-28 flex flex-col items-center gap-4 z-20">
        <div className="w-11 h-11 rounded-full border border-white p-0.5 relative">
            <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${productName}`} className="rounded-full" alt="Avatar" />
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-[#FE2C55] rounded-full p-0.5 text-[8px] font-black">+</div>
        </div>
        <div className="flex flex-col items-center"><Heart className="w-8 h-8 fill-white" /><span className="text-[10px] font-bold">128K</span></div>
        <div className="flex flex-col items-center"><MessageCircle className="w-8 h-8 fill-white" /><span className="text-[10px] font-bold">3,501</span></div>
        <div className="flex flex-col items-center"><Bookmark className="w-8 h-8 fill-white" /><span className="text-[10px] font-bold">22.1K</span></div>
        <div className="flex flex-col items-center"><Send className="w-8 h-8 fill-white" /><span className="text-[10px] font-bold">Share</span></div>
      </div>
      
      <div className="absolute left-3 bottom-24 right-16 z-20">
        <div className="font-bold text-sm mb-1 flex items-center gap-2">
            @{productName.toLowerCase().replace(/\s/g, '')}
            <span className="text-[10px] bg-white/20 px-1 rounded">Suggested</span>
        </div>
        <div className="text-xs line-clamp-3 mb-3 leading-tight font-medium drop-shadow-lg">{mockup.primaryText}</div>
        <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-2 py-1 rounded-sm w-fit border border-white/10">
            <Volume2 className="w-3 h-3" />
            <span className="text-[9px] font-medium italic">Music from the community</span>
        </div>
      </div>

      <div className="absolute bottom-6 left-3 right-3 z-20">
        <button className="w-full bg-[#FE2C55] text-white font-black py-4 rounded-sm uppercase tracking-tighter text-sm italic shadow-[0_0_30px_rgba(254,44,85,0.4)] transition-all active:scale-95 group flex items-center justify-center gap-2">
          {mockup.cta}
          <ExternalLink className="w-4 h-4" />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 h-1 bg-white/20 w-full z-10">
          <div className="h-full bg-white transition-all duration-100 ease-linear" style={{ width: `${videoProgress}%` }}></div>
      </div>
    </div>
  );

  const renderYouTubeSkippable = () => (
    <div className="relative aspect-video bg-black w-full h-full overflow-hidden text-white font-sans">
      {!isSkipped ? (
          <>
            <img src={activeImage} className="w-full h-full object-cover" alt="YouTube Ad" />
            <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-between items-end">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md border border-white/10">
                        <User className="w-6 h-6" />
                    </div>
                    <div>
                        <div className="text-xs font-bold">{productName}</div>
                        <div className="text-[10px] text-white/60">Visit advertiser's site</div>
                    </div>
                </div>
                <button className="bg-white text-black font-black text-xs px-6 py-2 rounded-sm shadow-xl flex items-center gap-2">
                    {mockup.cta} <ExternalLink className="w-3 h-3" />
                </button>
            </div>
            {/* Skip Button */}
            <div className="absolute bottom-16 right-0 z-30">
                {videoProgress > 15 ? (
                    <button 
                        onClick={() => setIsSkipped(true)}
                        className="bg-black/80 backdrop-blur-md border-y border-l border-white/20 py-2.5 px-6 flex items-center gap-2 group hover:bg-white hover:text-black transition-all"
                    >
                        <span className="text-xs font-bold">Skip Ad</span>
                        <SkipForward className="w-4 h-4" />
                    </button>
                ) : (
                    <div className="bg-black/60 backdrop-blur-md py-2.5 px-6 text-xs font-bold text-white/60 border-y border-l border-white/10">
                        Skip Ad in {Math.max(0, 5 - Math.floor(videoProgress / 3))}s
                    </div>
                )}
            </div>
            {/* Progress */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
                <div className="h-full bg-red-600" style={{ width: `${videoProgress}%` }}></div>
            </div>
          </>
      ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-900 text-center p-8">
              <Play className="w-12 h-12 text-white/20 mb-4" />
              <div className="text-sm font-bold text-white/60">Video Resumes...</div>
              <button onClick={() => setIsSkipped(false)} className="mt-4 text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-colors">Replay Ad</button>
          </div>
      )}
    </div>
  );

  const renderYouTubeOverlay = () => (
    <div className="relative aspect-video bg-zinc-800 w-full h-full overflow-hidden text-white font-sans">
      <div className="w-full h-full bg-black/40 flex items-center justify-center">
          <Play className="w-12 h-12 text-white/10" />
      </div>
      {/* Overlay Ad */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[90%] bg-white rounded shadow-2xl flex p-2 items-center gap-3 z-20 border border-slate-200">
          <img src={activeImage} className="w-12 h-12 rounded object-cover" alt="Overlay Ad" />
          <div className="flex-1 min-w-0">
              <div className="text-black font-bold text-[11px] leading-tight truncate">{mockup.headline}</div>
              <div className="text-slate-500 text-[9px] line-clamp-1">{mockup.primaryText}</div>
          </div>
          <button className="bg-[#4285F4] text-white text-[10px] font-bold px-3 py-1.5 rounded shrink-0">
              {mockup.cta}
          </button>
      </div>
    </div>
  );

  const renderYouTubeDisplay = () => (
    <div className="bg-slate-900/10 p-4 border border-slate-200 rounded-lg flex gap-4 w-full h-full font-sans text-black">
        <div className="w-1/3 aspect-square relative bg-slate-200 rounded-lg overflow-hidden shrink-0">
            <img src={activeImage} className="w-full h-full object-cover" alt="YouTube Display Ad" />
            <div className="absolute top-1 left-1 bg-yellow-400 text-[8px] font-black px-1 rounded leading-tight">AD</div>
        </div>
        <div className="flex flex-col justify-center flex-1">
            <h4 className="font-bold text-sm leading-tight mb-1">{mockup.headline}</h4>
            <p className="text-[11px] text-slate-500 line-clamp-2 mb-3">{mockup.primaryText}</p>
            <button className="bg-blue-600 text-white text-[10px] font-bold py-2 rounded uppercase tracking-wider">
                {mockup.cta}
            </button>
        </div>
    </div>
  );

  const renderYouTubeCard = () => (
    <div className="relative aspect-video bg-zinc-800 w-full h-full overflow-hidden text-white font-sans">
      <div className="w-full h-full bg-black flex items-center justify-center">
          <Play className="w-12 h-12 text-white/5" />
      </div>
      {/* Sponsored Card */}
      <div className="absolute top-2 right-2 w-32 bg-white rounded shadow-xl p-2 z-20 flex flex-col gap-2 border border-slate-200 animate-fade-in-up">
          <div className="flex justify-between items-center mb-1">
              <span className="text-[8px] font-black text-slate-400 uppercase">Sponsored</span>
              <Info className="w-2.5 h-2.5 text-slate-300" />
          </div>
          <img src={activeImage} className="w-full aspect-square object-cover rounded" alt="Card Ad" />
          <div className="text-black font-bold text-[10px] leading-tight text-center">{mockup.headline}</div>
          <button className="w-full bg-blue-600 text-white text-[9px] font-bold py-1 rounded">
              {mockup.cta}
          </button>
      </div>
    </div>
  );

  const renderContent = () => {
    const format = mockup.format;
    
    // specialized renders
    if (format === 'TIKTOK_SPARK') return renderTikTokSpark();
    if (format === 'YOUTUBE_SKIPPABLE') return renderYouTubeSkippable();
    if (format === 'YOUTUBE_NON_SKIPPABLE') return renderYouTubeSkippable(); // Visual is same, just no skip logic but UI handles it
    if (format === 'YOUTUBE_BUMPER') return renderYouTubeSkippable(); 
    if (format === 'YOUTUBE_OVERLAY') return renderYouTubeOverlay();
    if (format === 'YOUTUBE_DISPLAY') return renderYouTubeDisplay();
    if (format === 'YOUTUBE_CARD') return renderYouTubeCard();

    // original platform logic
    const plat = mockup.platform.toLowerCase();
    if (format === 'CAROUSEL') return renderMetaCarousel();
    if (format === 'COLLECTION') return renderMetaCollection();
    if (plat.includes('tiktok')) return renderTikTokSpark();
    if (plat.includes('display')) return renderGoogleDisplay();
    if (plat.includes('google search')) {
        return (
            <div className="bg-white p-5 w-full h-full text-black font-sans">
                <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-bold border border-slate-300 px-1 rounded">Ad</span>
                    <span className="text-[11px] text-slate-600">https://www.{productName.toLowerCase().replace(/\s/g, '')}.com</span>
                </div>
                <h3 className="text-[#1a0dab] text-lg font-medium hover:underline cursor-pointer mb-1">{mockup.headline}</h3>
                <p className="text-[#4d5156] text-sm leading-relaxed mb-4">{mockup.primaryText}</p>
                <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                    <div className="text-[#1a0dab] text-[13px] hover:underline cursor-pointer">Explore Deals</div>
                    <div className="text-[#1a0dab] text-[13px] hover:underline cursor-pointer">Top Sellers</div>
                </div>
            </div>
        );
    }
    // Default Meta Feed
    return (
        <div className="bg-white flex flex-col w-full h-full text-black font-sans overflow-hidden">
          <div className="p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden"><img src={`https://api.dicebear.com/7.x/initials/svg?seed=${productName}`} alt="Profile" /></div>
              <div><div className="text-[12px] font-bold leading-none">{productName}</div><div className="text-[10px] text-slate-500">Sponsored</div></div>
            </div>
            <MoreHorizontal className="text-slate-400 w-4 h-4" />
          </div>
          <div className="px-3 pb-2 text-[12px] line-clamp-3">{mockup.primaryText}</div>
          <div className="relative aspect-[4/5] bg-slate-100">
            <img src={activeImage} className="w-full h-full object-cover" alt="Feed Ad" />
            <div className="absolute bottom-0 left-0 right-0 bg-white p-3 flex justify-between items-center border-t border-slate-100">
              <div className="flex-1 min-w-0 pr-4">
                <div className="text-[9px] text-slate-500 uppercase font-black">SHOP.BRAND.COM</div>
                <div className="text-[13px] font-bold truncate">{mockup.headline}</div>
              </div>
              <button className="bg-slate-100 px-4 py-2 rounded text-[11px] font-bold uppercase shrink-0">{mockup.cta}</button>
            </div>
          </div>
        </div>
    );
  };

  const getPlatformIcon = () => {
    const fmt = mockup.format;
    if (fmt.startsWith('YOUTUBE')) return <Play className="w-4 h-4 text-red-500" />;
    // Fix: TrendingUp now imported to fix error on line 270
    if (fmt.includes('TIKTOK')) return <TrendingUp className="w-4 h-4 text-cyan-400" />;
    if (fmt === 'CAROUSEL') return <Grid className="w-4 h-4 text-blue-400" />;
    return <ShoppingBag className="w-4 h-4 text-slate-400" />;
  };

  return (
    <div className="space-y-4 animate-fade-in group/preview">
      <div className="flex justify-between items-center bg-[#0F1629] p-3 rounded-2xl border border-white/5 shadow-inner">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center">
            {getPlatformIcon()}
          </div>
          <div>
             <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">{mockup.platform}</span>
             <div className="text-[11px] text-slate-200 font-bold leading-none">{mockup.format.replace(/_/g, ' ')} AD</div>
          </div>
        </div>
        <div className="flex gap-2">
            <button onClick={() => setShowSafeZones(!showSafeZones)} className={`p-2 rounded-xl transition-all border ${showSafeZones ? 'bg-red-500/20 border-red-500/40 text-red-400' : 'bg-slate-800 border-slate-700 text-slate-500'}`} title="Safe Zones"><ShieldCheck className="w-4 h-4" /></button>
            <label className="p-2 bg-slate-800 border border-slate-700 rounded-xl text-slate-400 hover:text-white transition-all cursor-pointer"><Upload className="w-4 h-4" /><input type="file" className="hidden" onChange={handleFileUpload} accept="image/*" /></label>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[320px]">
        <div className={`w-full bg-[#0B0F19] rounded-[48px] border-[12px] border-slate-900 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] overflow-hidden transition-all duration-700 group-hover/preview:shadow-blue-500/10 ${mockup.format.includes('DISPLAY') || mockup.format.includes('OVERLAY') || mockup.format.includes('YOUTUBE') ? 'aspect-video rounded-3xl border-4' : 'aspect-[9/19]'}`}>
          {!(mockup.format.includes('SEARCH') || mockup.format.includes('DISPLAY') || mockup.format.startsWith('YOUTUBE')) && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-7 bg-slate-900 rounded-b-3xl z-50 flex justify-center items-end pb-1.5"><div className="w-10 h-1 bg-slate-800 rounded-full"></div></div>
          )}
          <div className="w-full h-full bg-white relative">
            {renderContent()}
            {showSafeZones && (
                <div className="absolute inset-0 border-x-[30px] border-b-[160px] border-t-[80px] border-red-500/10 pointer-events-none z-30">
                    <div className="w-full h-full border-2 border-dashed border-red-500/30 flex items-center justify-center"><span className="bg-red-500 text-white text-[8px] font-black px-2 py-1 rounded">UI OVERLAY AREA</span></div>
                </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdPreview;
