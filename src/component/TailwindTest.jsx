import React from 'react';

const TailwindTest = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden">
        <div className="p-8">
          <h1 className="text-3xl font-bold text-blue-600 mb-4">
            Test Tailwind CSS
          </h1>
          <p className="text-gray-700 mb-4">
            Si vous voyez ce texte avec des styles appliqués, Tailwind fonctionne !
          </p>
          <div className="flex space-x-4">
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
              Bouton Bleu
            </button>
            <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
              Bouton Vert
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TailwindTest;
