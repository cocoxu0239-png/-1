
import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX, Hand, MousePointer2, Wand2, Fingerprint } from 'lucide-react';
import { AppState, ColorTheme, GestureData } from '../types';

interface OverlayProps {
  isMuted: boolean;
  setIsMuted: (m: boolean) => void;
  appState: AppState;
  colorTheme: ColorTheme;
  gestureMode: boolean;
  gestureData: GestureData;
}

export const Overlay: React.FC<OverlayProps> = ({ 
  isMuted, 
  setIsMuted, 
  appState, 
  colorTheme, 
  gestureMode, 
  gestureData 
}) => {
  const [cursorPos, setCursorPos] = useState({ x: 0.5, y: 0.5 });
  const [showGreeting, setShowGreeting] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowGreeting(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  const getThemeAccent = () => {
    switch (colorTheme) {
      case ColorTheme.GOLD: return 'text-yellow-400 border-yellow-400/20';
      case ColorTheme.BLUE: return 'text-blue-400 border-blue-400/20';
      case ColorTheme.PURPLE: return 'text-purple-400 border-purple-400/20';
      default: return 'text-pink-400 border-pink-400/20';
    }
  };

  const getThemeName = () => {
    switch (colorTheme) {
      case ColorTheme.GOLD: return '金耀';
      case ColorTheme.BLUE: return '冰蓝';
      case ColorTheme.PURPLE: return '幻紫';
      default: return '粉黛';
    }
  };

  useEffect(() => {
    if (gestureData.isActive) {
      setCursorPos({ x: gestureData.x, y: gestureData.y });
    }
  }, [gestureData.x, gestureData.y, gestureData.isActive]);

  return (
    <>
      {/* Top Header */}
      <div className="absolute top-0 left-0 w-full p-10 flex justify-between items-start pointer-events-none z-30">
        <div className="transition-opacity duration-1000" style={{ opacity: showGreeting ? 1 : 0.6 }}>
          <h2 className={`text-4xl font-serif tracking-tighter italic ${getThemeAccent()}`}>
            Merry Christmas!
          </h2>
          <div className="h-px w-12 bg-white/10 mt-4"></div>
        </div>
        
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="p-4 bg-white/5 hover:bg-white/10 backdrop-blur-3xl rounded-full text-white/50 hover:text-white transition-all pointer-events-auto border border-white/5"
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
      </div>

      {/* Bottom Status Panel */}
      <div className="absolute bottom-10 left-10 pointer-events-none z-30">
        <div className="flex items-center gap-6 backdrop-blur-3xl p-6 rounded-[2rem] border border-white/5 shadow-2xl bg-black/20">
          <div className={`w-12 h-12 flex items-center justify-center rounded-2xl text-white/80 border border-white/10 transition-transform ${gestureData.isPinching ? 'scale-90 opacity-50' : 'scale-100'}`}>
            {gestureMode ? <Hand size={20} /> : <MousePointer2 size={20} />}
          </div>
          <div className="pr-4">
            <p className="text-white/30 text-[8px] tracking-[0.4em] mb-1 font-bold">{getThemeName()}</p>
            <p className="text-white text-xl font-serif italic tracking-wider leading-none">
              {appState === AppState.TREE ? '圣树' : '星云'}
            </p>
          </div>
        </div>
      </div>

      {/* Side HUD for Gestures */}
      {gestureMode && (
        <div className="absolute top-40 left-10 pointer-events-none z-30 flex flex-col gap-3">
          <div className="bg-black/40 backdrop-blur-3xl px-6 py-4 rounded-3xl border border-white/5 flex items-center gap-4">
            <Wand2 size={14} className={`${getThemeAccent()} ${gestureData.isPinching ? 'animate-spin' : ''}`} />
            <span className="text-white/60 text-[9px] tracking-[0.3em] font-medium">
              {gestureData.isPinching ? '凝聚' : '扩散'}
            </span>
          </div>
          
          <div className="bg-black/20 backdrop-blur-xl px-4 py-2 rounded-full border border-white/5 flex items-center gap-3">
            <Fingerprint size={12} className={gestureData.fingerCount > 0 ? "text-white/80 animate-pulse" : "text-white/10"} />
            <p className="text-[8px] text-white/40 tracking-[0.2em]">指控: {gestureData.fingerCount}</p>
          </div>
        </div>
      )}

      {/* Custom Gesture Cursor */}
      {gestureMode && gestureData.isActive && (
        <div 
          className="fixed pointer-events-none z-50 flex items-center justify-center"
          style={{
            left: `${(1 - cursorPos.x) * 100}%`,
            top: `${cursorPos.y * 100}%`,
            transition: 'left 0.2s cubic-bezier(0.1, 0, 0, 1), top 0.2s cubic-bezier(0.1, 0, 0, 1)'
          }}
        >
          <div className={`
            relative w-8 h-8 flex items-center justify-center transition-all duration-700
            ${gestureData.isPinching ? 'scale-50' : 'scale-100'}
          `}>
            <div className={`absolute inset-0 rounded-full border border-white/20 ${gestureData.isPinching ? 'scale-0' : 'scale-100 animate-ping'}`}></div>
            <div className="w-1 h-1 rounded-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)]"></div>
          </div>
        </div>
      )}
    </>
  );
};
