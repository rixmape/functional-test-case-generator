import { useState, useCallback } from 'react';
import { TestCase, Scope, TestStatus } from '../types';
import { generateScopes, generateTestCases } from '../services/geminiService';

type Page = 'html-input' | 'scope-selection' | 'test-cases';
type InputType = 'url' | 'html';

export const useAppManager = () => {
  const [page, setPage] = useState<Page>('html-input');
  const [inputType, setInputType] = useState<InputType>('url');
  const [url, setUrl] = useState<string>('');
  const [htmlContent, setHtmlContent] = useState<string>('');
  const [scopes, setScopes] = useState<Scope[]>([]);
  const [testCases, setTestCases] = useState<TestCase[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedTestCase, setSelectedTestCase] = useState<TestCase | null>(null);

  const analyzeContent = useCallback(async (content: string) => {
    if (!content.trim()) {
        setError("HTML content is empty and cannot be analyzed.");
        return;
    }
    setIsLoading(true);
    setError(null);
    setScopes([]);
    try {
        const generatedScopes = await generateScopes(content);
        setHtmlContent(content); 
        setScopes(generatedScopes);
        setPage('scope-selection');
    } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred during analysis.');
        setPage('html-input');
    } finally {
        setIsLoading(false);
    }
  }, []);

  const handleSubmit = useCallback(async () => {
    if (inputType === 'url') {
        if (!url.trim()) return;
        setIsLoading(true);
        setError(null);
        try {
            const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`;
            const response = await fetch(proxyUrl);
            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Failed to fetch URL: ${response.status} ${response.statusText}. Details: ${errorText}`);
            }
            const fetchedHtml = await response.text();
            await analyzeContent(fetchedHtml);
        } catch (err) {
            setError(err instanceof Error ? `Failed to fetch from URL. This may be due to network issues or CORS restrictions. ${err.message}` : 'An unknown error occurred while fetching the URL.');
            setPage('html-input');
            setIsLoading(false);
        }
    } else {
        if (!htmlContent.trim()) return;
        await analyzeContent(htmlContent);
    }
  }, [inputType, url, htmlContent, analyzeContent]);


  const handleGenerateTestCases = useCallback(async (selectedScopeIds: string[], numCases?: number) => {
    if (selectedScopeIds.length === 0) {
        setError("Please select at least one scope to generate test cases.");
        return;
    }
    setIsLoading(true);
    setError(null);
    setTestCases([]);
    try {
        const selectedScopeLabels = scopes
            .filter(s => selectedScopeIds.includes(s.id))
            .map(s => s.label);
      const cases = await generateTestCases(htmlContent, selectedScopeLabels, numCases);
      const initialTestCases = cases.map(tc => ({
          ...tc,
          status: 'Not Run' as TestStatus,
          notes: '',
      }));
      setTestCases(initialTestCases);
      setPage('test-cases');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred while generating test cases.');
      setPage('scope-selection');
    } finally {
      setIsLoading(false);
    }
  }, [htmlContent, scopes]);

  const handleUpdateTestCase = (updatedTestCase: TestCase) => {
    setTestCases(prevTestCases =>
        prevTestCases.map(tc =>
            tc.id === updatedTestCase.id ? updatedTestCase : tc
        )
    );
    if (selectedTestCase && selectedTestCase.id === updatedTestCase.id) {
        setSelectedTestCase(updatedTestCase);
    }
  };

  const handleBackToHtmlInput = () => {
    setPage('html-input');
    setScopes([]);
    setError(null);
  };
  
  const handleStartOver = () => {
    setPage('html-input');
    setUrl('');
    setHtmlContent('');
    setScopes([]);
    setTestCases([]);
    setError(null);
  };

  const handleCardClick = (testCase: TestCase) => {
    setSelectedTestCase(testCase);
  };

  const handleCloseModal = () => {
    setSelectedTestCase(null);
  };

  return {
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
  };
};
