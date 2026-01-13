import React from 'react';
import { HistoryItem } from '../types';

interface HistoryViewerProps {
    history: HistoryItem[];
    onSelect: (item: HistoryItem) => void;
}

export const HistoryViewer: React.FC<HistoryViewerProps> = ({ history, onSelect }) => {
    if (history.length === 0) return null;

    return (
        <div className="mt-16 border-t border-gray-200 pt-10">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Recent History <span className="text-sm font-normal text-gray-500 ml-2">(Last 7 days)</span></h3>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {history.map((item) => (
                    <div 
                        key={item.id} 
                        onClick={() => onSelect(item)}
                        className="group relative cursor-pointer rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
                    >
                        <div className="aspect-square bg-gray-100 relative overflow-hidden">
                            <img 
                                src={item.editedImage} 
                                alt={item.prompt} 
                                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            
                            {/* Resolution Badge */}
                            <span className={`absolute top-2 right-2 text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm backdrop-blur-md
                                ${item.resolution === '4K' ? 'bg-purple-500 text-white' : 
                                  item.resolution === '2K' ? 'bg-indigo-500 text-white' : 
                                  'bg-white/90 text-gray-700'}`}>
                                {item.resolution}
                            </span>
                        </div>
                        <div className="p-3">
                            <p className="text-xs text-gray-500 mb-1">
                                {new Date(item.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                            </p>
                            <p className="text-sm font-medium text-gray-900 line-clamp-2 leading-tight" title={item.prompt}>
                                {item.prompt}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
