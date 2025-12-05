import React, { useRef, useState } from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';
import { ImageState } from '../types';

interface UploadZoneProps {
  onImageSelect: (image: ImageState) => void;
  currentImage: ImageState | null;
}

const UploadZone: React.FC<UploadZoneProps> = ({ onImageSelect, currentImage }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert("Please upload an image file.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result && typeof e.target.result === 'string') {
        onImageSelect({
          file,
          previewUrl: e.target.result,
          base64: e.target.result,
          mimeType: file.type
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      handleFile(e.target.files[0]);
    }
  };

  return (
    <div className="w-full h-full min-h-[300px] md:min-h-[400px] flex flex-col">
      <div className="flex items-center justify-between mb-2">
        <label className="text-xs font-bold uppercase tracking-widest text-cyan-500/80 font-mono">Input Source</label>
        {currentImage && (
          <button 
            onClick={() => {
                if (fileInputRef.current) fileInputRef.current.value = '';
                fileInputRef.current?.click();
            }}
            className="text-xs text-slate-400 hover:text-white transition-colors underline"
          >
            Change Image
          </button>
        )}
      </div>

      <div
        className={`flex-1 relative rounded-xl border-2 border-dashed transition-all duration-300 group overflow-hidden ${
          isDragging 
            ? 'border-cyan-400 bg-cyan-900/20 scale-[0.99]' 
            : 'border-slate-700 hover:border-slate-500 bg-slate-800/30'
        }`}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleChange}
          accept="image/png, image/jpeg, image/webp"
          className="hidden"
        />

        {currentImage ? (
          <div className="absolute inset-0 flex items-center justify-center p-4">
             {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={currentImage.previewUrl!} 
              alt="Preview" 
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl shadow-black/50"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/70 px-4 py-2 rounded-full border border-white/10 text-white font-medium pointer-events-none">
                    Drop new image to replace
                </div>
            </div>
          </div>
        ) : (
          <div 
            className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 border border-slate-700 group-hover:border-cyan-500/50 shadow-lg group-hover:shadow-cyan-500/20">
              <Upload className="w-8 h-8 text-slate-400 group-hover:text-cyan-400 transition-colors" />
            </div>
            <p className="text-lg font-medium text-slate-300">Drop image here</p>
            <p className="text-sm text-slate-500 mt-2">or click to browse</p>
            <div className="mt-6 flex gap-2">
                <span className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-xs text-slate-500 font-mono">PNG</span>
                <span className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-xs text-slate-500 font-mono">JPG</span>
                <span className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-xs text-slate-500 font-mono">WEBP</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadZone;