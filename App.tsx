import React, { useState, useCallback } from 'react';
import Coin from './components/Coin';
import FlipButton from './components/FlipButton';
import { CoinSide } from './types';

const App: React.FC = () => {
  const [rotation, setRotation] = useState<number>(0);
  const [isFlipping, setIsFlipping] = useState<boolean>(false);
  const [result, setResult] = useState<CoinSide | null>(null);

  const flipCoin = useCallback(() => {
    if (isFlipping) return;

    setIsFlipping(true);
    setResult(null); // Optional: clear result immediately if you want, or wait

    // Logic: 50/50 chance
    const isHeads = Math.random() < 0.5;
    const outcome = isHeads ? CoinSide.HEADS : CoinSide.TAILS;

    // Trigger haptic feedback if available (Android-first feature)
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }

    setRotation((prevRotation) => {
      // Ensure we spin at least 5 times (1800 degrees) for visual effect
      const minSpins = 5;
      const baseRotation = 360 * minSpins;
      
      let nextRotation = prevRotation + baseRotation;

      // Current visual position modulo 360
      // 0 = Heads, 180 = Tails (visually)
      // We need to land on 0 mod 360 for Heads, 180 mod 360 for Tails.
      
      const targetRemainder = isHeads ? 0 : 180;
      const currentRemainder = nextRotation % 360;

      // Adjust nextRotation to align with target
      if (currentRemainder !== targetRemainder) {
        nextRotation += 180;
      }
      
      // Slight randomness in final degree to make it look less robotic? 
      // No, for "clean UI" perfectly flat landing is better.
      
      return nextRotation;
    });

    // Match the timeout with the CSS transition duration (1.5s = 1500ms)
    setTimeout(() => {
      setResult(outcome);
      setIsFlipping(false);
      
      // Success haptic
      if (navigator.vibrate) {
        navigator.vibrate([50, 50, 50]);
      }
    }, 1500);
  }, [isFlipping]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-between py-12 px-4 font-sans overflow-hidden">
      
      {/* Header Area */}
      <header className="flex flex-col items-center gap-2 mt-4">
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Coin Flip</h1>
        <p className="text-slate-500 text-sm">Tap to flip</p>
      </header>

      {/* Main Content Area - Centered */}
      <main className="flex-1 flex flex-col items-center justify-center gap-12 w-full max-w-md">
        
        {/* The Coin */}
        <div className="relative">
           <Coin rotation={rotation} />
           {/* Shadow beneath coin */}
           <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-40 h-4 bg-black/10 rounded-[100%] blur-md transition-all duration-300"
                style={{ 
                  opacity: isFlipping ? 0.5 : 0.8,
                  transform: `translateX(-50%) scale(${isFlipping ? 0.8 : 1})` 
                }}
           />
        </div>

        {/* Result Display */}
        <div className="h-16 flex items-center justify-center">
          {result && !isFlipping ? (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <span className={`text-4xl font-black tracking-widest ${result === CoinSide.HEADS ? 'text-yellow-600' : 'text-gray-600'}`}>
                {result}
              </span>
            </div>
          ) : (
            <div className={`text-2xl font-medium text-slate-300 transition-opacity duration-300 ${isFlipping ? 'opacity-100' : 'opacity-0'}`}>
              ...
            </div>
          )}
        </div>

      </main>

      {/* Footer / Controls */}
      <footer className="w-full flex justify-center mb-8">
        <FlipButton onClick={flipCoin} disabled={isFlipping} />
      </footer>

    </div>
  );
};

export default App;