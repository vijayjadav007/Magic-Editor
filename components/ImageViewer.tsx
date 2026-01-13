import React, { useState } from 'react';
import { ImageFile } from '../types';
import { Button } from './Button';

interface ImageViewerProps {
  originalImage: ImageFile;
  editedImage?: string | null;
  onReset: () => void;
}

export const ImageViewer: React.FC<ImageViewerProps> = ({ originalImage, editedImage, onReset }) => {
  const [viewMode, setViewMode] = useState<'split' | 'original' | 'edited'>('split');

  const handleDownload = () => {
    if (!editedImage) return;
    const link = document.createElement('a');
    link.href = editedImage;
    link.download = `edited-${originalImage.name}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const originalSrc = `data:${originalImage.mimeType};base64,${originalImage.data}`;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Toolbar */}
      <div className="border-b border-gray-200 p-4 flex flex-wrap items-center justify-between gap-4 bg-gray-50">
        <div className="flex gap-2">
           <button 
             onClick={() => setViewMode('original')}
             className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${viewMode === 'original' ? 'bg-white text-indigo-600 shadow-sm ring-1 ring-gray-200' : 'text-gray-600 hover:bg-gray-200'}`}
           >
             Original
           </button>
           <button 
             onClick={() => setViewMode('split')}
             className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${viewMode === 'split' ? 'bg-white text-indigo-600 shadow-sm ring-1 ring-gray-200' : 'text-gray-600 hover:bg-gray-200'}`}
           >
             Split View
           </button>
           <button 
             onClick={() => setViewMode('edited')}
             disabled={!editedImage}
             className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${viewMode === 'edited' ? 'bg-white text-indigo-600 shadow-sm ring-1 ring-gray-200' : 'text-gray-600 hover:bg-gray-200 disabled:opacity-50'}`}
           >
             Edited
           </button>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={onReset} className="text-sm">
            Upload New
          </Button>
          {editedImage && (
            <Button onClick={handleDownload} className="text-sm">
              Download
            </Button>
          )}
        </div>
      </div>

      {/* Image Display */}
      <div className="relative bg-gray-900 w-full min-h-[400px] max-h-[70vh] flex items-center justify-center overflow-auto p-4">
        {viewMode === 'original' && (
          <img src={originalSrc} alt="Original" className="max-w-full max-h-full object-contain shadow-2xl rounded-lg" />
        )}

        {viewMode === 'edited' && editedImage && (
          <img src={editedImage} alt="Edited" className="max-w-full max-h-full object-contain shadow-2xl rounded-lg" />
        )}

        {viewMode === 'split' && (
           <div className="flex flex-col md:flex-row gap-4 w-full h-full justify-center">
             <div className="flex-1 flex flex-col items-center min-w-0">
               <span className="mb-2 text-xs uppercase tracking-wider text-gray-400 font-semibold">Original</span>
               <img src={originalSrc} alt="Original" className="max-w-full max-h-full object-contain shadow-lg rounded-lg border border-gray-700" />
             </div>
             {editedImage && (
               <div className="flex-1 flex flex-col items-center min-w-0">
                  <span className="mb-2 text-xs uppercase tracking-wider text-green-400 font-semibold">Gemini Result</span>
                  <img src={editedImage} alt="Edited" className="max-w-full max-h-full object-contain shadow-lg rounded-lg border border-green-900/50" />
               </div>
             )}
             {!editedImage && (
               <div className="flex-1 flex items-center justify-center border-2 border-dashed border-gray-700 rounded-lg bg-gray-800/50 text-gray-500">
                 <p>Edit preview will appear here</p>
               </div>
             )}
           </div>
        )}
      </div>
    </div>
  );
};
