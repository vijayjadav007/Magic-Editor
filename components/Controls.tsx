import React, { useState } from 'react';
import { Button } from './Button';
import { ImageResolution } from '../types';

interface ControlsProps {
  onEdit: (prompt: string, resolution: ImageResolution) => void;
  isProcessing: boolean;
}

export const Controls: React.FC<ControlsProps> = ({ onEdit, isProcessing }) => {
  const [customPrompt, setCustomPrompt] = useState('');
  const [resolution, setResolution] = useState<ImageResolution>('1K');

  const PRESETS = [
    { label: 'Detailed Enhance', prompt: 'Significantly enhance the details, sharpness, and clarity of the image, refining textures and edges for a high-definition look.', icon: '🔍' },
    { label: 'Make Realistic', prompt: 'Make the image look hyper-realistic, improving textures, lighting, and shadows for a natural photography look.', icon: '📸' },
    { label: 'Enhance Photo', prompt: 'Enhance overall image quality, improve sharpness, reduce noise, and optimize lighting and contrast.', icon: '✨' },
    { label: 'Blur Faces', prompt: 'Blur all faces in the photo to protect privacy.', icon: '🙈' },
    { label: 'Blur Background', prompt: 'Blur the background to focus on the subject.', icon: '🌫️' },
    { label: 'Remove People', prompt: 'Remove all people from the background.', icon: '👥' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customPrompt.trim()) {
      onEdit(customPrompt, resolution);
    }
  };

  const handlePresetClick = (presetLabel: string, prompt: string) => {
    // If user selects "Detailed Enhance", prefer higher resolution if selected, or default to current
    let targetResolution = resolution;
    if (presetLabel === 'Detailed Enhance' && resolution === '1K') {
       // Optionally auto-upgrade, but let's stick to user choice or maybe suggest it. 
       // For now, respect user selection but user can select 4K.
    }
    onEdit(prompt, targetResolution);
  };

  return (
    <div className="space-y-6">
      {/* Resolution Settings */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Output Resolution</h3>
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">High Res requires Pro</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {(['1K', '2K', '4K'] as ImageResolution[]).map((res) => (
            <button
              key={res}
              type="button"
              onClick={() => setResolution(res)}
              disabled={isProcessing}
              className={`
                relative flex flex-col items-center justify-center py-2 px-1 rounded-lg text-sm font-medium border-2 transition-all
                ${resolution === res 
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                }
                ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}
              `}
            >
              <span>{res}</span>
              {res !== '1K' && (
                <span className="text-[9px] text-gray-400 font-normal mt-0.5">High Detail</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          {PRESETS.map((preset) => (
            <Button
              key={preset.label}
              variant="secondary"
              onClick={() => handlePresetClick(preset.label, preset.prompt)}
              disabled={isProcessing}
              className="w-full text-left justify-start h-auto text-sm py-3 px-3 whitespace-normal"
            >
              <span className="mr-2 text-xl flex-shrink-0">{preset.icon}</span>
              <span className="leading-tight">{preset.label}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Custom Edit */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Custom Edit</h3>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <textarea
            rows={3}
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder="Describe your edit (e.g., 'Make the lighting more dramatic and increase texture details')"
            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2.5 border resize-none text-sm"
            disabled={isProcessing}
          />
          <Button 
            type="submit" 
            disabled={!customPrompt.trim() || isProcessing}
            isLoading={isProcessing}
            className="w-full"
          >
            Generate Edit
          </Button>
        </form>
      </div>
    </div>
  );
};
