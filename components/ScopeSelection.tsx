import React, { useState } from 'react';
import { Scope } from '../types';

interface ScopeSelectionProps {
  scopes: Scope[];
  onSubmit: (selectedScopeIds: string[], numberOfTestCases?: number) => void;
  onBack: () => void;
  isLoading: boolean;
}

const ScopeSelection: React.FC<ScopeSelectionProps> = ({ scopes, onSubmit, onBack, isLoading }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [numCases, setNumCases] = useState<string>('5');

  const handleToggle = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };
  
  const handleSubmit = () => {
    const caseCount = numCases ? parseInt(numCases, 10) : undefined;
    onSubmit(selectedIds, caseCount);
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-8 px-4">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Select Test Scope</h2>
        <p className="mt-1 text-gray-500">Choose the functionalities you want to generate test cases for.</p>
      </div>
      
      <div className="space-y-3 mb-8">
        {scopes.map(scope => (
          <button
            key={scope.id}
            type="button"
            onClick={() => handleToggle(scope.id)}
            className={`w-full text-left p-4 border rounded-lg transition-all duration-200 ${
              selectedIds.includes(scope.id)
                ? 'bg-gray-800 text-white border-gray-800 shadow-md'
                : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
            }`}
          >
            <div>
              <span className="font-semibold">{scope.label}</span>
              <p className={`text-sm mt-1 ${selectedIds.includes(scope.id) ? 'text-gray-300' : 'text-gray-500'}`}>
                {scope.description}
              </p>
            </div>
          </button>
        ))}
      </div>

      <div className="mb-6">
        <label htmlFor="num-test-cases" className="block text-gray-600 font-medium mb-2">
          Preferred Number of Test Cases (Optional)
        </label>
        <input
          id="num-test-cases"
          type="number"
          value={numCases}
          onChange={(e) => setNumCases(e.target.value)}
          placeholder="e.g., 5"
          min="1"
          className="w-full p-3 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 transition"
          disabled={isLoading}
        />
      </div>

      <div className="flex justify-between items-center">
        <button
          onClick={onBack}
          disabled={isLoading}
          className="px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-md hover:bg-gray-300 disabled:bg-gray-100 disabled:cursor-not-allowed transition-colors duration-200"
        >
          Back
        </button>
        <button
          onClick={handleSubmit}
          disabled={isLoading || selectedIds.length === 0}
          className="px-6 py-3 bg-gray-800 text-white font-semibold rounded-md hover:bg-gray-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
        >
          {isLoading ? 'Generating...' : `Generate Test Cases (${selectedIds.length})`}
        </button>
      </div>
    </div>
  );
};

export default ScopeSelection;