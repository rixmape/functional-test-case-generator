import React from 'react';
import Header from './components/Header';
import InputForm from './components/InputForm';
import ScopeSelection from './components/ScopeSelection';
import TestCaseGrid from './components/TestCaseGrid';
import TestCaseModal from './components/TestCaseModal';
import { useAppManager } from './hooks/useAppManager';
import { exportToCSV, exportToJSON } from './utils/exportUtils';

const App: React.FC = () => {
  const {
    page,
    inputType,
    setInputType,
    url,
    setUrl,
    htmlContent,
    setHtmlContent,
    scopes,
    testCases,
    isLoading,
    error,
    selectedTestCase,
    handleSubmit,
    handleGenerateTestCases,
    handleUpdateTestCase,
    handleBackToHtmlInput,
    handleStartOver,
    handleCardClick,
    handleCloseModal
  } = useAppManager();

  const renderError = () => {
    if (!error) return null;
    return (
      <div className="w-full max-w-4xl mx-auto my-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">
        <p><strong>Error:</strong> {error}</p>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Header />
      <main>
        {page === 'html-input' && (
          <>
            <InputForm
              url={url}
              setUrl={setUrl}
              htmlContent={htmlContent}
              setHtmlContent={setHtmlContent}
              onSubmit={handleSubmit}
              isLoading={isLoading}
              inputType={inputType}
              setInputType={setInputType}
            />
            {renderError()}
            {!isLoading && !error && (
              <div className="text-center text-gray-500 my-12">
                <p>Enter a URL or paste HTML and click "Analyze" to define the test scope.</p>
              </div>
            )}
          </>
        )}
        
        {page === 'scope-selection' && (
          <>
            <ScopeSelection 
                scopes={scopes} 
                onSubmit={handleGenerateTestCases} 
                onBack={handleBackToHtmlInput}
                isLoading={isLoading}
            />
            {renderError()}
          </>
        )}
        
        {page === 'test-cases' && (
          <TestCaseGrid 
            testCases={testCases} 
            onCardClick={handleCardClick}
            onStartOver={handleStartOver}
            onExportCSV={() => exportToCSV(testCases)}
            onExportJSON={() => exportToJSON(testCases)}
          />
        )}
      </main>
      <TestCaseModal 
        testCase={selectedTestCase} 
        onClose={handleCloseModal}
        onUpdate={handleUpdateTestCase}
      />
    </div>
  );
};

export default App;
