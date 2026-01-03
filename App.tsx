
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Experience } from './components/Experience';
import { Overlay } from './components/Overlay';
import { AppState, ColorTheme, GestureData } from './types';
import { HandTracker } from './components/HandTracker';

const App: React.FC = () => {
  const [started, setStarted] = useState(false);
  const [gestureMode, setGestureMode] = useState(false);
  const [treeState, setTreeState] = useState<AppState>(AppState.TREE);
  const [colorTheme, setColorTheme] = useState<ColorTheme>(ColorTheme.PINK);
  const [isMuted, setIsMuted] = useState(false);
  
  const [gestureData, setGestureData] = useState<GestureData>({
    isActive: false,
    x: 0.5,
    y: 0.5,
    isPinching: false,
    isThumbUp: false,
    fingerCount: 0,
    handSize: 1,
    handRotation: 0
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (started) {
      // Instrumental Christmas background music
      audioRef.current = new Audio('https://files.freemusicarchive.org/storage-freemusicarchive-org/music/ccCommunity/Loyalty_Freak_Music/WITCHY_CHRISTMAS/Loyalty_Freak_Music_-_05_Last_Christmas_Instrumental.mp3');
      audioRef.current.loop = true;
      audioRef.current.volume = 0.4;
      if (!isMuted) {
        audioRef.current.play().catch(() => {
            console.log("Audio play blocked by browser policy. Interaction required.");
        });
      }
    }
    return () => {
      audioRef.current?.pause();
    };
  }, [started]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // Handle gesture-to-theme mapping
  useEffect(() => {
    if (!gestureMode || !gestureData.isActive) {
      if (!gestureMode && colorTheme !== ColorTheme.PINK) {
          setColorTheme(ColorTheme.PINK);
      }
      return;
    }

    // Pinch -> Assemble; Spread -> Explode
    if (gestureData.isPinching) {
      if (treeState !== AppState.TREE) setTreeState(AppState.TREE);
    } else {
      if (treeState !== AppState.EXPLODE) setTreeState(AppState.EXPLODE);
    }

    // Finger Count -> Theme Color
    let targetTheme = ColorTheme.PINK;
    if (gestureData.fingerCount === 1) {
      targetTheme = ColorTheme.BLUE;
    } else if (gestureData.fingerCount >= 2) {
      targetTheme = ColorTheme.GOLD;
    } else {
      targetTheme = ColorTheme.PINK;
    }

    if (colorTheme !== targetTheme) {
      setColorTheme(targetTheme);
    }
  }, [gestureData, gestureMode, treeState, colorTheme]);

  const toggleState = useCallback(() => {
    setTreeState(prev => prev === AppState.TREE ? AppState.EXPLODE : AppState.TREE);
  }, []);

  const handleStart = (withGestures: boolean) => {
    setStarted(true);
    setGestureMode(withGestures);
  };

  return (
    <div className="w-full h-screen relative bg-[#010001] overflow-hidden select-none">
      <Experience 
        appState={treeState} 
        colorTheme={colorTheme} 
        gestureData={gestureData} 
        onCanvasClick={toggleState} 
      />

      {!started && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black transition-opacity duration-1000">
          <div className="text-center p-8 max-w-sm w-full">
            <h1 className="text-5xl font-serif text-pink-100 mb-12 drop-shadow-[0_0_30px_rgba(255,255,255,0.4)] italic">
              Merry Christmas!
            </h1>
            
            <div className="flex flex-col gap-5">
              <button 
                onClick={() => handleStart(false)}
                className="py-4 border border-white/10 hover:border-pink-500/50 text-white/60 hover:text-white transition-all duration-700 rounded-full tracking-[0.8em] text-[10px]"
              >
                普通模式
              </button>
              
              <button 
                onClick={() => handleStart(true)}
                className="py-4 bg-pink-600/20 border border-pink-500/30 hover:bg-pink-600/40 text-pink-100 font-medium rounded-full transition-all duration-700 tracking-[0.8em] text-[10px] shadow-[0_0_40px_rgba(219,39,119,0.1)]"
              >
                开启魔法交互
              </button>
            </div>

            <div className="mt-16 flex justify-center gap-8 opacity-20 text-[8px] tracking-[0.5em] text-white uppercase">
              <span>🖱️ 鼠标控制 / 视野旋转</span>
              <span>🖐️ 手势控制 / 视觉互动</span>
            </div>
          </div>
        </div>
      )}

      {started && (
        <>
          <Overlay 
            isMuted={isMuted} 
            setIsMuted={setIsMuted} 
            appState={treeState} 
            colorTheme={colorTheme}
            gestureMode={gestureMode}
            gestureData={gestureData}
          />
          
          {gestureMode && (
            <div className="fixed bottom-10 right-10 w-48 h-36 rounded-3xl overflow-hidden border border-white/5 shadow-2xl z-40 bg-black/40 backdrop-blur-3xl">
              <HandTracker onGesture={setGestureData} />
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default App;
