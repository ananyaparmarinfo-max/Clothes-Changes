import React, { useState, useCallback, useRef } from 'react';

interface ImageUploaderProps {
  onImageUpload: (base64: string, mimeType: string) => void;
  onClear: () => void;
  title: string;
  icon: React.ReactNode;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, onClear, title, icon }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File | null) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        if (base64String) {
          setPreview(reader.result as string);
          onImageUpload(base64String, file.type);
        }
      };
      reader.readAsDataURL(file);
    }
  }, [onImageUpload]);
  
  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreview(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
    onClear();
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleClick = () => {
    if (!preview) {
        fileInputRef.current?.click();
    }
  };

  return (
    <div className="w-full max-w-md">
      <h2 className="text-xl font-semibold mb-4 text-center text-gray-700">{title}</h2>
      <div
        className={`relative w-full h-80 rounded-xl border-2 border-dashed flex justify-center items-center cursor-pointer transition-all duration-300 shadow-sm ${isDragging ? 'border-blue-500 bg-blue-50' : 'bg-white border-gray-300 hover:border-gray-400'}`}
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleChange}
          accept="image/*"
          className="hidden"
        />
        {preview ? (
            <>
              <img src={preview} alt="Preview" className="w-full h-full object-contain rounded-xl p-2" />
              <button
                onClick={handleClear}
                className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white rounded-full p-1.5 transition-colors"
                aria-label="Remove image"
              >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
              </button>
            </>
        ) : (
          <div className="text-center text-gray-500">
            {icon}
            <p className="mt-2 font-semibold">Drag & drop an image</p>
            <p className="text-sm">or click to select a file</p>
          </div>
        )}
      </div>
    </div>
  );
};