import React, { useState } from 'react';
import Hero from './components/Hero';
import UploadZone from './components/UploadZone';
import PromptInput from './components/PromptInput';
import ResultView from './components/ResultView';
import { editImageWithGemini } from './services/geminiService';
import { ImageState, GeneratedImageState, AppStatus } from './types';
import { Info } from 'lucide-react';

const App: React.FC = () => {
  const [currentImage, setCurrentImage] = useState<ImageState | null>(null);
  const [generatedImage, setGeneratedImage] = useState<GeneratedImageState>({
    url: null,
    loading: false,
    error: null,
  });
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);

  const handleImageSelect = (image: ImageState) => {
    setCurrentImage(image);
    setStatus(AppStatus.READY);
    // Reset previous generation
    setGeneratedImage({ url: null, loading: false, error: null });
  };

  const handleGenerate = async (prompt: string) => {
    if (!currentImage?.base64) return;

    setStatus(AppStatus.GENERATING);
    setGeneratedImage({ url: null, loading: true, error: null });

    try {
      const resultBase64 = await editImageWithGemini(
        currentImage.base64,
        currentImage.mimeType,
        prompt
      );
      
      setGeneratedImage({
        url: resultBase64,
        loading: false,
        error: null
      });
      setStatus(AppStatus.SUCCESS);
    } catch (err: any) {
      setGeneratedImage({
        url: null,
        loading: false,
        error: err.message || "Something went wrong"
      });
      setStatus(AppStatus.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pb-20">
      <Hero />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Input */}
          <div className="flex flex-col gap-6">
            <div className="bg-slate-900/50 rounded-2xl p-1 border border-slate-800 shadow-xl backdrop-blur-sm">
                <div className="bg-slate-900 rounded-xl p-6">
                    <UploadZone 
                        onImageSelect={handleImageSelect} 
                        currentImage={currentImage} 
                    />
                </div>
            </div>

            <PromptInput 
                onGenerate={handleGenerate} 
                disabled={status === AppStatus.GENERATING || !currentImage} 
            />

            {/* Aesthetic Decor */}
            <div className="hidden lg:block p-6 rounded-2xl bg-slate-900/30 border border-slate-800/50">
                <div className="flex items-start gap-3 text-slate-500 text-sm">
                    <Info className="w-5 h-5 text-cyan-500 shrink-0 mt-0.5" />
                    <p>
                        Tip: For best results with <span className="text-cyan-400 font-mono">Nano Banana</span>, be specific about the lighting and style you want to add.
                        Example: "A dramatic mathematical roller-coaster landscape, a 3D curvy graph line flowing up and down..."
                    </p>
                </div>
            </div>
          </div>

          {/* Right Column: Output */}
          <div className="flex flex-col h-full">
            <div className="bg-slate-900/50 rounded-2xl p-1 border border-slate-800 shadow-xl backdrop-blur-sm h-full min-h-[500px]">
                <div className="bg-slate-900 rounded-xl p-6 h-full flex flex-col">
                    <ResultView 
                        generatedImage={generatedImage} 
                        status={status} 
                    />
                </div>
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="mt-20 text-center text-slate-600 text-sm pb-8">
        <p>Powered by Gemini 2.5 Flash Image ("Nano Banana")</p>
      </footer>
    </div>
  );
};

export default App;