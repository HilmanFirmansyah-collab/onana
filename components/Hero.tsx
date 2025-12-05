import React from 'react';
import { Zap, Activity } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <header className="w-full py-8 md:py-12 px-4 flex flex-col items-center justify-center text-center relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl -z-10" />

      <div className="flex items-center gap-3 mb-4">
        <Activity className="w-8 h-8 text-cyan-400" />
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-amber-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">
          NANO BANANA
        </h1>
        <Zap className="w-8 h-8 text-amber-400" />
      </div>
      
      <p className="text-slate-400 max-w-lg mx-auto text-lg md:text-xl font-light">
        Edit reality with <span className="font-mono text-cyan-400 font-bold">Gemini 2.5</span>. 
        Describe the change, witness the math.
      </p>
      
      <div className="mt-6 h-1 w-24 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50" />
    </header>
  );
};

export default Hero;