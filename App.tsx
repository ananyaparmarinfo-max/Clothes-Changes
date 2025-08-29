import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ResultDisplay } from './components/ResultDisplay';
import { virtualTryOn } from './services/geminiService';
import type { UploadedImage } from './types';

const App: React.FC = () => {
  const [personImage, setPersonImage] = useState<UploadedImage | null>(null);
  const [clothingImage, setClothingImage] = useState<UploadedImage | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [generatedText, setGeneratedText] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleTryOn = useCallback(async () => {
    if (!personImage || !clothingImage) {
      setError("Please upload both your image and the clothing image.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);
    setGeneratedText(null);

    try {
      const result = await virtualTryOn(personImage, clothingImage);
      if (result.image) {
        setGeneratedImage(`data:image/png;base64,${result.image}`);
      } else {
        setError("The model did not return an image. It might have said: " + (result.text || "No response."));
      }
      setGeneratedText(result.text);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
      console.error(e);
      setError(`Failed to generate image. ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [personImage, clothingImage]);

  const PersonIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );

  const ClothingIcon = (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5.526 7.385A7.476 7.476 0 0112 5.25a7.476 7.476 0 016.474 2.135m-12.948 0V18a2.25 2.25 0 002.25 2.25h8.448a2.25 2.25 0 002.25-2.25V7.385m-12.948 0l-2.024-.928A2.25 2.25 0 012.25 4.5h19.5a2.25 2.25 0 012.25 2.25v.208l-2.024.928M5.526 7.385L2.25 9v9a2.25 2.25 0 002.25 2.25h15a2.25 2.25 0 002.25-2.25V9l-3.276-1.615" />
    </svg>
  );

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 font-sans">
      <main className="container mx-auto px-4 py-8">
        <Header />
        
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          
          <div className="flex flex-col items-center">
            <ImageUploader
              title="1. Upload Your Image"
              onImageUpload={(base64, mimeType) => setPersonImage({ base64, mimeType })}
              onClear={() => setPersonImage(null)}
              icon={PersonIcon}
            />
          </div>

          <div className="flex flex-col items-center">
            <ImageUploader
              title="2. Upload Clothing"
              onImageUpload={(base64, mimeType) => setClothingImage({ base64, mimeType })}
              onClear={() => setClothingImage(null)}
              icon={ClothingIcon}
            />
          </div>
          
          <div className="md:col-span-2 lg:col-span-1">
             <ResultDisplay
              isLoading={isLoading}
              image={generatedImage}
              text={generatedText}
            />
          </div>
        </div>
        
        <div className="mt-8 text-center">
          <button
            onClick={handleTryOn}
            disabled={!personImage || !clothingImage || isLoading}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white font-bold py-4 px-16 rounded-full text-lg transition-all duration-300 shadow-lg shadow-indigo-500/30 transform hover:scale-105"
          >
            {isLoading ? 'Generating...' : 'Virtual Try-On'}
          </button>
        </div>

        {error && (
          <div className="mt-8 max-w-2xl mx-auto bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg text-center" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

      </main>
    </div>
  );
};

export default App;