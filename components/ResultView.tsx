import React from 'react';
import { Download, Loader2, AlertTriangle, Sparkles } from 'lucide-react';
import { GeneratedImageState, AppStatus } from '../types';

interface ResultViewProps {
  generatedImage: GeneratedImageState;
  status: AppStatus;
}

const ResultView: React.FC<ResultViewProps> = ({ generatedImage, status }) => {
  const handleDownload = () => {
    if (generatedImage.url) {
      const link = document.createElement('a');
      link.href = generatedImage.url;
      link.download = `nano-banana-edit-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  if (status === AppStatus.IDLE || status === AppStatus.READY) {
    return (
      <div className="w-full h-full min-h-[300px] md:min-h-[400px] flex flex-col">
         <label className="text-xs font-bold uppercase tracking-widest text-amber-500/80 font-mono mb-2">Output Result</label>
        <div className="flex-1 rounded-xl border-2 border-dashed border-slate-800 bg-slate-900/50 flex flex-col items-center justify-center text-slate-600 p-8">
            <Sparkles className="w-12 h-12 mb-4 opacity-20" />
            <p>Generated image will appear here</p>
        </div>
      </div>
    );
  }

  if (status === AppStatus.GENERATING) {
    return (
      <div className="w-full h-full min-h-[300px] md:min-h-[400px] flex flex-col">
        <label className="text-xs font-bold uppercase tracking-widest text-amber-500/80 font-mono mb-2">Processing...</label>
        <div className="flex-1 rounded-xl border border-amber-500/20 bg-slate-900 relative overflow-hidden flex flex-col items-center justify-center">
            {/* Loading Animation */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-900/10 via-slate-900 to-slate-900" />
            
            <div className="relative z-10 flex flex-col items-center">
                <Loader2 className="w-12 h-12 text-amber-400 animate-spin mb-4" />
                <p className="text-amber-200 font-mono animate-pulse">Consulting the Banana...</p>
            </div>

            {/* Scanning line effect */}
            <div className="absolute top-0 left-0 w-full h-1 bg-amber-500/50 shadow-[0_0_20px_rgba(245,158,11,0.5)] animate-[scan_2s_ease-in-out_infinite]" />
        </div>
        <style>{`
            @keyframes scan {
                0% { top: 0%; opacity: 0; }
                10% { opacity: 1; }
                90% { opacity: 1; }
                100% { top: 100%; opacity: 0; }
            }
        `}</style>
      </div>
    );
  }

  if (status === AppStatus.ERROR) {
     return (
      <div className="w-full h-full min-h-[300px] md:min-h-[400px] flex flex-col">
        <label className="text-xs font-bold uppercase tracking-widest text-red-500/80 font-mono mb-2">Error</label>
        <div className="flex-1 rounded-xl border border-red-900/50 bg-red-900/10 flex flex-col items-center justify-center p-6 text-center">
            <AlertTriangle className="w-12 h-12 text-red-400 mb-4" />
            <p className="text-red-200 font-medium mb-2">Generation Failed</p>
            <p className="text-sm text-red-300/70 max-w-xs">{generatedImage.error}</p>
        </div>
      </div>
    );
  }

  // SUCCESS
  return (
    <div className="w-full h-full min-h-[300px] md:min-h-[400px] flex flex-col">
        <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-bold uppercase tracking-widest text-amber-500/80 font-mono">Output Result</label>
            <button 
                onClick={handleDownload}
                className="flex items-center gap-2 text-xs font-bold text-amber-400 hover:text-amber-300 uppercase tracking-wider transition-colors"
            >
                <Download className="w-4 h-4" />
                Download
            </button>
        </div>
        
        <div className="flex-1 relative rounded-xl border border-amber-500/30 bg-black overflow-hidden group shadow-[0_0_30px_rgba(245,158,11,0.1)]">
            <img 
                src={generatedImage.url!} 
                alt="Generated" 
                className="w-full h-full object-contain"
            />
            {/* Shine effect on hover */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/0 via-white/0 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        </div>
    </div>
  );
};

export default ResultView;