import { GoogleGenAI } from "@google/genai";
import { ImageFile, ImageResolution } from "../types";

export const editImageWithGemini = async (image: ImageFile, prompt: string, resolution: ImageResolution = '1K'): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    // Use 'gemini-3-pro-image-preview' for 2K/4K, 'gemini-2.5-flash-image' for 1K
    const isHighRes = resolution === '2K' || resolution === '4K';
    const model = isHighRes ? 'gemini-3-pro-image-preview' : 'gemini-2.5-flash-image';

    const config: any = {};
    if (isHighRes) {
      config.imageConfig = {
        imageSize: resolution
      };
    }

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              data: image.data,
              mimeType: image.mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: Object.keys(config).length > 0 ? config : undefined,
    });

    let editedImageUrl = '';

    if (response.candidates && response.candidates[0].content && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64EncodeString = part.inlineData.data;
          // Verify if the mimeType is present, otherwise guess or default to png as that's common for output
          const mimeType = part.inlineData.mimeType || 'image/png'; 
          editedImageUrl = `data:${mimeType};base64,${base64EncodeString}`;
          break; // Found the image, exit loop
        }
      }
    }

    if (!editedImageUrl) {
      throw new Error("No image data returned from Gemini.");
    }

    return editedImageUrl;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
