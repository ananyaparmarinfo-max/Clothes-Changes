import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
        Gemini Virtual Try-On
      </h1>
      <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
        Upload your photo and an image of an outfit to see how it looks on you, powered by generative AI.
      </p>
    </header>
  );
};