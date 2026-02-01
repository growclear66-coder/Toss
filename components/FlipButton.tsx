import React from 'react';
import { FlipButtonProps } from '../types';

const FlipButton: React.FC<FlipButtonProps> = ({ onClick, disabled }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full max-w-xs py-4 px-8 rounded-2xl text-xl font-bold tracking-wider uppercase
        transition-all duration-200 transform active:scale-95 shadow-lg
        ${disabled 
          ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none' 
          : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-xl hover:-translate-y-1'
        }
      `}
    >
      {disabled ? 'Flipping...' : 'Flip Coin'}
    </button>
  );
};

export default FlipButton;