
import React from 'react';
import { TestCase } from '../types';

interface TestCaseCardProps {
  testCase: TestCase;
  onClick: () => void;
}

const statusConfig = {
    'Not Run': { color: 'bg-gray-400', label: 'Not Run' },
    'Passed': { color: 'bg-green-500', label: 'Passed' },
    'Failed': { color: 'bg-red-500', label: 'Failed' },
    'Blocked': { color: 'bg-yellow-500', label: 'Blocked' },
};


const TestCaseCard: React.FC<TestCaseCardProps> = ({ testCase, onClick }) => {
  const { color, label } = statusConfig[testCase.status];
  return (
    <div
      onClick={onClick}
      className="bg-white border border-gray-200 rounded-lg p-6 cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        <h3 className="text-lg font-bold text-gray-800 truncate">{testCase.title}</h3>
        <p className="text-sm text-gray-500 mt-2 line-clamp-2">{testCase.objective}</p>
      </div>
      <div className="mt-4 flex justify-between items-center">
        <div className="text-xs font-medium text-gray-400">{testCase.id}</div>
        <div className="flex items-center gap-2">
            <div className={`w-2.5 h-2.5 rounded-full ${color}`}></div>
            <span className="text-xs font-semibold text-gray-600">{label}</span>
        </div>
      </div>
    </div>
  );
};

export default TestCaseCard;
