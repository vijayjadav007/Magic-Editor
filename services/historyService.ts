import { HistoryItem } from '../types';

const STORAGE_KEY = 'magic_editor_history';
const MAX_DAYS = 7;
const MAX_ITEMS = 6; // Limit items to avoid LocalStorage quota issues with base64 images

export const getHistory = (): HistoryItem[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    
    const parsed: HistoryItem[] = JSON.parse(stored);
    const sevenDaysAgo = Date.now() - (MAX_DAYS * 24 * 60 * 60 * 1000);
    
    // Filter by date
    const filtered = parsed.filter(item => item.timestamp > sevenDaysAgo);
    
    // Update storage if items expired
    if (filtered.length !== parsed.length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    }
    
    return filtered.sort((a, b) => b.timestamp - a.timestamp);
  } catch (e) {
    console.error("Failed to load history", e);
    return [];
  }
};

export const saveToHistory = (item: HistoryItem) => {
  try {
    const history = getHistory();
    // Prepend new item, keep only MAX_ITEMS
    const newHistory = [item, ...history].slice(0, MAX_ITEMS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
  } catch (e) {
    console.error("Failed to save history (likely quota exceeded)", e);
  }
};

export const clearHistory = () => {
    localStorage.removeItem(STORAGE_KEY);
};
