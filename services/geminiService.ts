import { GoogleGenAI, Modality } from "@google/genai";
import type { UploadedImage, TryOnResult } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function virtualTryOn(
  personImage: UploadedImage,
  clothingImage: UploadedImage
): Promise<TryOnResult> {
  const model = 'gemini-2.5-flash-image-preview';

  const personImagePart = {
    inlineData: {
      data: personImage.base64,
      mimeType: personImage.mimeType,
    },
  };

  const clothingImagePart = {
    inlineData: {
      data: clothingImage.base64,
      mimeType: clothingImage.mimeType,
    },
  };

  const textPart = {
    text: "Given the image of the person and the image of the clothing, generate a new image where the person is wearing the clothing. Maintain the person's pose, body, and the original background. The output should be a single, photorealistic image.",
  };

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [personImagePart, clothingImagePart, textPart],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    const result: TryOnResult = { image: null, text: null };

    if (response.candidates && response.candidates.length > 0) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          result.image = part.inlineData.data;
        } else if (part.text) {
          result.text = part.text;
        }
      }
    }
    
    if (!result.image && !result.text) {
        result.text = response.text; // fallback to top level text
    }
    
    if(!result.image && !result.text){
        throw new Error("API returned an empty response.");
    }

    return result;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Gemini API Error: ${error.message}`);
    }
    throw new Error("An unknown error occurred while communicating with the Gemini API.");
  }
}