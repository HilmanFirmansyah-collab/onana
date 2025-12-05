import React, { useState, useEffect } from 'react';
import { Wand2 } from 'lucide-react';

interface PromptInputProps {
  onGenerate: (prompt: string) => void;
  disabled: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({ onGenerate, disabled }) => {
  const [prompt, setPrompt] = useState('');
  
  // Suggestion chips
  const suggestions = [
    "Make it cyberpunk neon",
    "Add a retro VHS filter",
    "Turn into a sketch",
    "Remove the background",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onGenerate(prompt);
    }
  };

  return (
    <div className="w-full mt-6 md:mt-0">
      <label className="text-xs font-bold uppercase tracking-widest text-slate-400 font-mono mb-2 block">
        Directives
      </label>
      
      <form onSubmit={handleSubmit} className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-amber-500 rounded-xl blur opacity-20 transition-opacity duration-500 peer-focus-within:opacity-40"></div>
        <div className="relative bg-slate-900 rounded-xl border border-slate-700 focus-within:border-white/50 transition-colors p-1 flex items-center">
            <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe the changes (e.g., 'Add a glowing mathematical grid in the sky')"
                className="flex-1 bg-transparent border-none outline-none text-white px-4 py-3 placeholder:text-slate-600"
                disabled={disabled}
            />
            <button
                type="submit"
                disabled={disabled || !prompt.trim()}
                className={`
                    px-6 py-3 rounded-lg font-bold uppercase tracking-wider text-sm transition-all duration-300 flex items-center gap-2
                    ${disabled || !prompt.trim() 
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-white shadow-lg shadow-cyan-900/50 hover:shadow-cyan-500/30'
                    }
                `}
            >
                <Wand2 className="w-4 h-4" />
                <span className="hidden sm:inline">Execute</span>
            </button>
        </div>
      </form>

      <div className="flex flex-wrap gap-2 mt-3">
        {suggestions.map((s, i) => (
            <button
                key={i}
                type="button"
                onClick={() => setPrompt(s)}
                disabled={disabled}
                className="text-xs px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-all"
            >
                {s}
            </button>
        ))}
      </div>
    </div>
  );
};

export default PromptInput;