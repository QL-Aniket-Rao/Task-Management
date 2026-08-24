import React from 'react';

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <header className="p-8 bg-white shadow-xl rounded-lg">
        <h1 className="text-4xl font-bold text-indigo-600 mb-4">Task Manager Frontend</h1>
        <p className="text-gray-600">React & TypeScript powered by Tailwind CSS.</p>
        <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-500 text-blue-700">
            <p className="font-semibold">Status: Ready</p>
            <p className="text-sm">Frontend structure initialized successfully.</p>
        </div>
      </header>
    </div>
  );
}

export default App;
