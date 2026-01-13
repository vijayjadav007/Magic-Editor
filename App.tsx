import React, { useState, useEffect } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { ImageViewer } from './components/ImageViewer';
import { Controls } from './components/Controls';
import { HistoryViewer } from './components/HistoryViewer';
import { ImageFile, AppState, ImageResolution, HistoryItem } from './types';
import { editImageWithGemini } from './services/geminiService';
import { getHistory, saveToHistory } from './services/historyService';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [originalImage, setOriginalImage] = useState<ImageFile | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Load history on mount
  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleImageSelected = (image: ImageFile) => {
    setOriginalImage(image);
    setEditedImage(null);
    setAppState(AppState.SUCCESS); // Ready to edit
    setError(null);
  };

  const handleEdit = async (prompt: string, resolution: ImageResolution) => {
    if (!originalImage) return;

    setAppState(AppState.PROCESSING);
    setError(null);

    try {
      const result = await editImageWithGemini(originalImage, prompt, resolution);
      setEditedImage(result);
      setAppState(AppState.SUCCESS);

      // Save to history
      const newItem: HistoryItem = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        originalImage: originalImage,
        editedImage: result,
        prompt: prompt,
        resolution: resolution
      };
      
      saveToHistory(newItem);
      setHistory(getHistory()); // Reload history

    } catch (err: any) {
      setAppState(AppState.ERROR);
      const errorMessage = err instanceof Error ? err.message : 'Something went wrong while editing the image.';
      setError(errorMessage);
    }
  };

  const handleHistorySelect = (item: HistoryItem) => {
    setOriginalImage(item.originalImage);
    setEditedImage(item.editedImage);
    setAppState(AppState.SUCCESS);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setOriginalImage(null);
    setEditedImage(null);
    setAppState(AppState.IDLE);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans relative">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              AI
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
              Magic Editor
            </h1>
          </div>
          <div className="text-sm text-gray-500 hidden sm:block">
            Powered by Gemini 2.5 Flash & 3.0 Pro
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md shadow-sm">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Main Content Area */}
          {!originalImage ? (
            <div className="max-w-2xl mx-auto mt-20">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                  Transform Your Photos
                </h2>
                <p className="mt-4 text-lg text-gray-600">
                  Blur faces, remove objects, and reimagine your images using state-of-the-art AI.
                </p>
              </div>
              <ImageUploader onImageSelected={handleImageSelected} />
              
              <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3">
                <div className="text-center">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white mx-auto mb-4 text-2xl">
                    🔍
                  </div>
                  <h3 className="text-lg font-medium text-gray-900">Detailed Enhance</h3>
                  <p className="mt-2 text-base text-gray-500">Upscale to 2K or 4K with incredible detail.</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-purple-500 text-white mx-auto mb-4 text-2xl">
                    ✨
                  </div>
                  <h3 className="text-lg font-medium text-gray-900">Magic Erase</h3>
                  <p className="mt-2 text-base text-gray-500">Remove unwanted objects or people seamlessly.</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-pink-500 text-white mx-auto mb-4 text-2xl">
                    🎨
                  </div>
                  <h3 className="text-lg font-medium text-gray-900">Creative Edit</h3>
                  <p className="mt-2 text-base text-gray-500">Change backgrounds or apply artistic filters.</p>
                </div>
              </div>

              {/* History below upload area if idle */}
              <HistoryViewer history={history} onSelect={handleHistorySelect} />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                <ImageViewer 
                  originalImage={originalImage} 
                  editedImage={editedImage} 
                  onReset={handleReset} 
                />
                
                {/* History below editor when active */}
                <div className="hidden lg:block">
                  <HistoryViewer history={history} onSelect={handleHistorySelect} />
                </div>
              </div>
              <div className="lg:col-span-1">
                <div className="sticky top-24">
                  <Controls 
                    onEdit={handleEdit} 
                    isProcessing={appState === AppState.PROCESSING} 
                  />
                  
                  {appState === AppState.PROCESSING && (
                    <div className="mt-6 p-4 bg-indigo-50 rounded-lg border border-indigo-100 animate-pulse">
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0">
                          <div className="h-4 w-4 bg-indigo-600 rounded-full animate-bounce"></div>
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className="h-4 bg-indigo-200 rounded w-3/4"></div>
                          <div className="h-4 bg-indigo-200 rounded w-1/2"></div>
                        </div>
                      </div>
                      <p className="text-xs text-indigo-600 mt-3 font-medium text-center">
                        Gemini is analyzing and editing your photo...
                      </p>
                    </div>
                  )}
                </div>
              </div>
              
              {/* History below on mobile */}
              <div className="lg:hidden">
                 <HistoryViewer history={history} onSelect={handleHistorySelect} />
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
