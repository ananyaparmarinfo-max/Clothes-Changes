import React from 'react';
import { Spinner } from './Spinner';

interface ResultDisplayProps {
  isLoading: boolean;
  image: string | null;
  text: string | null;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ isLoading, image, text }) => {

  const handleDownload = () => {
    if (!image) return;
    const link = document.createElement('a');
    link.href = image;
    link.download = 'virtual-try-on-result.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <h2 className="text-xl font-semibold mb-4 text-center text-gray-700">3. View Result</h2>
       <div className="w-full h-80 bg-white rounded-xl flex items-center justify-center p-4 border border-gray-200 shadow-md">
        {isLoading ? (
          <div className="text-center">
            <Spinner />
            <p className="mt-4 text-gray-600 animate-pulse">AI is working its magic...</p>
            <p className="mt-2 text-sm text-gray-500">This may take a moment.</p>
          </div>
        ) : image ? (
          <div className="text-center w-full h-full flex flex-col justify-between items-center">
             <div className="flex-grow flex items-center justify-center overflow-hidden">
                <img src={image} alt="Generated try-on" className="max-w-full max-h-full object-contain rounded-md" />
             </div>
             <div className="mt-4 w-full">
                {text && <p className="mb-3 text-xs text-gray-500 italic">Model says: "{text}"</p>}
                <button
                  onClick={handleDownload}
                  className="w-full bg-gray-700 hover:bg-gray-800 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                >
                  Download Image
                </button>
             </div>
          </div>
        ) : (
          <div className="text-center text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="mt-2 font-semibold">Your generated image will appear here</p>
          </div>
        )}
      </div>
    </div>
  );
};