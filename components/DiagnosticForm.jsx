import React from 'react';

export default function DiagnosticForm() {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border max-w-2xl mx-auto mt-8">
      <h2 className="text-xl font-bold mb-4 text-gray-800">New Plant Diagnostic</h2>
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Plant Name</label>
          <input 
            type="text" 
            placeholder="e.g., Fiddle Leaf Fig" 
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-green-500 focus:border-green-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Upload Photo</label>
          <input 
            type="file" 
            accept="image/*"
            className="w-full border border-gray-300 rounded-md p-2 text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Symptoms</label>
          <textarea 
            rows="3"
            placeholder="e.g., yellowing leaves, brown spots, drooping..."
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-green-500 focus:border-green-500"
          ></textarea>
        </div>

        <button 
          type="submit" 
          className="w-full bg-green-600 text-white font-bold py-2 px-4 rounded-md hover:bg-green-700 transition-colors"
        >
          Submit for Analysis
        </button>
      </form>
    </div>
  );
}