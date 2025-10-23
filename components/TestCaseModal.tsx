
import React, { useState, useEffect } from 'react';
import { TestCase, TestStatus } from '../types';

interface TestCaseModalProps {
  testCase: TestCase | null;
  onClose: () => void;
  onUpdate: (testCase: TestCase) => void;
}

const statusOptions: { value: TestStatus, label: string, color: string, ringColor: string }[] = [
    { value: 'Not Run', label: 'Not Run', color: 'bg-gray-400', ringColor: 'ring-gray-300' },
    { value: 'Passed', label: 'Passed', color: 'bg-green-500', ringColor: 'ring-green-300' },
    { value: 'Failed', label: 'Failed', color: 'bg-red-500', ringColor: 'ring-red-300' },
    { value: 'Blocked', label: 'Blocked', color: 'bg-yellow-500', ringColor: 'ring-yellow-300' },
];

const DetailSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="mb-6">
        <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">{title}</h4>
        {children}
    </div>
);

const TestCaseModal: React.FC<TestCaseModalProps> = ({ testCase, onClose, onUpdate }) => {
  const [internalTestCase, setInternalTestCase] = useState<TestCase | null>(testCase);

  useEffect(() => {
    setInternalTestCase(testCase);
  }, [testCase]);

  if (!internalTestCase) {
    return null;
  }
  
  const handleStatusChange = (newStatus: TestStatus) => {
    const updatedTestCase = { ...internalTestCase, status: newStatus };
    setInternalTestCase(updatedTestCase);
    onUpdate(updatedTestCase);
  };

  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const updatedTestCase = { ...internalTestCase, notes: e.target.value };
    setInternalTestCase(updatedTestCase);
    onUpdate(updatedTestCase);
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4 transition-opacity"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 transition-colors"
          aria-label="Close modal"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>

        <header className="mb-6 border-b pb-4">
            <p className="text-xs font-semibold text-gray-400">{internalTestCase.id}</p>
            <h2 className="text-2xl font-bold text-gray-800 mt-1">{internalTestCase.title}</h2>
        </header>

        <main>
            <DetailSection title="Objective">
                <p className="text-gray-700">{internalTestCase.objective}</p>
            </DetailSection>

            {internalTestCase.preconditions && internalTestCase.preconditions.length > 0 && (
                <DetailSection title="Preconditions">
                    <ul className="list-disc list-inside space-y-1 text-gray-700">
                        {internalTestCase.preconditions.map((pre, index) => <li key={index}>{pre}</li>)}
                    </ul>
                </DetailSection>
            )}

            <DetailSection title="Test Steps">
                <ol className="list-decimal list-inside space-y-2 text-gray-700">
                    {internalTestCase.steps.map((step, index) => <li key={index}>{step}</li>)}
                </ol>
            </DetailSection>

            <DetailSection title="Expected Result">
                <p className="text-gray-700 bg-gray-100 p-3 rounded-md border border-gray-200">{internalTestCase.expectedResult}</p>
            </DetailSection>
            
            <DetailSection title="Status">
                <div className="flex flex-wrap gap-2">
                    {statusOptions.map(({ value, label, color, ringColor }) => (
                        <button
                            key={value}
                            onClick={() => handleStatusChange(value)}
                            className={`px-3 py-1.5 text-sm font-semibold rounded-full flex items-center gap-2 focus:outline-none transition-all duration-200 ${
                                internalTestCase.status === value
                                ? `${color} text-white ring-2 ring-offset-1 ${ringColor}`
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                            <span className={`w-2.5 h-2.5 rounded-full ${internalTestCase.status === value ? 'bg-white/50' : color}`}></span>
                            {label}
                        </button>
                    ))}
                </div>
            </DetailSection>

            <DetailSection title="Notes">
                <textarea
                    value={internalTestCase.notes || ''}
                    onChange={handleNotesChange}
                    placeholder="Add any relevant notes for this test case..."
                    className="w-full h-28 p-3 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 transition"
                />
            </DetailSection>
        </main>
      </div>
    </div>
  );
};

export default TestCaseModal;
