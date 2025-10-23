
import React from 'react';
import { TestCase } from '../types';
import TestCaseCard from './TestCaseCard';

interface TestCaseGridProps {
  testCases: TestCase[];
  onCardClick: (testCase: TestCase) => void;
  onStartOver: () => void;
  onExportCSV: () => void;
  onExportJSON: () => void;
}

const TestCaseGrid: React.FC<TestCaseGridProps> = ({ testCases, onCardClick, onStartOver, onExportCSV, onExportJSON }) => {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 my-8">
      <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Generated Test Cases</h2>
        <div className="flex items-center gap-2">
           <button 
            onClick={onExportJSON}
            className="px-4 py-2 text-sm bg-white border border-gray-300 text-gray-700 font-semibold rounded-md hover:bg-gray-50 transition-colors duration-200"
          >
            Export JSON
          </button>
          <button 
            onClick={onExportCSV}
            className="px-4 py-2 text-sm bg-white border border-gray-300 text-gray-700 font-semibold rounded-md hover:bg-gray-50 transition-colors duration-200"
          >
            Export CSV
          </button>
          <button 
            onClick={onStartOver}
            className="px-5 py-2 bg-gray-200 text-gray-700 font-semibold rounded-md hover:bg-gray-300 transition-colors duration-200"
          >
            Start Over
          </button>
        </div>
      </div>
      
      {testCases.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testCases.map((tc) => (
            <TestCaseCard key={tc.id} testCase={tc} onClick={() => onCardClick(tc)} />
          ))}
        </div>
      ) : (
        <div className="text-center text-gray-500 py-16 border-2 border-dashed border-gray-300 rounded-lg">
          <p>No test cases were generated based on the selected scope.</p>
        </div>
      )}
    </div>
  );
};

export default TestCaseGrid;
