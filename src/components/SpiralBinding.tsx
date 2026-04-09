import React from 'react';

export const SpiralBinding: React.FC = () => {
  // Create an array for our spiral loops
  // On desktop we might want 24, on mobile fewer, but let's just use CSS flex space-evenly
  const pairs = Array.from({ length: 20 });

  return (
    <div className="absolute top-0 left-0 w-full flex justify-between px-6 -mt-3 z-30 pointer-events-none">
      
      {/* Hanger Hook in the Center */}
      <div className="absolute top-[-24px] left-1/2 -translate-x-1/2 flex flex-col items-center">
        <div className="w-1 h-3 bg-zinc-400 rounded-t-full shadow-sm" />
        <div className="w-6 h-6 border-b-2 border-l-2 border-r-2 border-zinc-700 rounded-b-full transform -translate-y-1 shadow-sm" />
      </div>

      {pairs.map((_, i) => (
        <div key={i} className="flex gap-1 relative pt-2">
          {/* Hole punch simulation */}
          <div className="absolute bottom-[-4px] left-[-3px] w-3 h-3 rounded-full bg-zinc-900 border border-zinc-700/50 shadow-inner" />
          <div className="absolute bottom-[-4px] right-[-3px] w-3 h-3 rounded-full bg-zinc-900 border border-zinc-700/50 shadow-inner" />
          
          {/* Wire loops */}
          <div className="w-[4px] h-[22px] bg-gradient-to-b from-zinc-300 via-zinc-400 to-zinc-600 rounded-full shadow-[0_4px_4px_rgba(0,0,0,0.5)] transform rotate-[10deg] origin-bottom" />
          <div className="w-[4px] h-[22px] bg-gradient-to-b from-zinc-300 via-zinc-400 to-zinc-600 rounded-full shadow-[0_4px_4px_rgba(0,0,0,0.5)] transform rotate-[10deg] origin-bottom" />
        </div>
      ))}
    </div>
  );
};
