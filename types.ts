export type ImageResolution = '1K' | '2K' | '4K';

export interface ImageFile {
  data: string; // Base64 string
  mimeType: string;
  name: string;
}

export enum AppState {
  IDLE = 'IDLE',
  PROCESSING = 'PROCESSING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  originalImage: ImageFile;
  editedImage: string;
  prompt: string;
  resolution: ImageResolution;
}

export interface EditRequest {
  image: ImageFile;
  prompt: string;
}
