import React from 'react';
import { motion } from 'framer-motion';
import { CoinSide } from '../types';

interface CoinProps {
  rotation: number;
}

const Coin: React.FC<CoinProps> = ({ rotation }) => {
  return (
    <div className="relative w-64 h-64 perspective-[1000px]">
      <motion.div
        className="w-full h-full preserve-3d relative"
        animate={{ rotateY: rotation }}
        transition={{ duration: 1.5, ease: [0.4, 0.0, 0.2, 1] }}
      >
        {/* Heads Side (Front) */}
        <div className="absolute inset-0 w-full h-full backface-hidden rounded-full shadow-xl">
          <div className="w-full h-full rounded-full bg-gradient-to-br from-yellow-300 via-yellow-500 to-yellow-600 p-2 flex items-center justify-center border-4 border-yellow-600">
            <div className="w-full h-full rounded-full border-2 border-yellow-200/50 flex flex-col items-center justify-center bg-yellow-400 shadow-inner">
               <span className="text-6xl font-bold text-yellow-700 drop-shadow-md">H</span>
               <span className="text-sm font-semibold text-yellow-800 tracking-widest mt-2">HEADS</span>
            </div>
          </div>
          {/* Shine effect */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/30 to-transparent pointer-events-none" />
        </div>

        {/* Tails Side (Back) */}
        <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 rounded-full shadow-xl">
          <div className="w-full h-full rounded-full bg-gradient-to-br from-gray-300 via-gray-400 to-gray-500 p-2 flex items-center justify-center border-4 border-gray-600">
             <div className="w-full h-full rounded-full border-2 border-gray-200/50 flex flex-col items-center justify-center bg-gray-300 shadow-inner">
               <span className="text-6xl font-bold text-gray-700 drop-shadow-md">T</span>
               <span className="text-sm font-semibold text-gray-800 tracking-widest mt-2">TAILS</span>
            </div>
          </div>
          {/* Shine effect */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/30 to-transparent pointer-events-none" />
        </div>
      </motion.div>
    </div>
  );
};

export default Coin;