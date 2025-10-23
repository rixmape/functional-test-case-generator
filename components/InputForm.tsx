import React, { useMemo } from 'react';

type InputType = 'url' | 'html';

interface InputFormProps {
  url: string;
  setUrl: (url: string) => void;
  htmlContent: string;
  setHtmlContent: (html: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
  inputType: InputType;
  setInputType: (type: InputType) => void;
}

const InputForm: React.FC<InputFormProps> = ({ 
  url,
  setUrl,
  htmlContent, 
  setHtmlContent, 
  onSubmit, 
  isLoading,
  inputType,
  setInputType
}) => {
  const isUrlInvalid = useMemo(() => {
    if (inputType === 'url' && url.trim()) {
      if (!/^(https?:\/\/)/i.test(url)) {
        return true;
      }
      try {
        new URL(url);
        return false;
      } catch (_) {
        return true;
      }
    }
    return false;
  }, [url, inputType]);

  const isSubmitDisabled = isLoading || (inputType === 'url' ? !url.trim() || isUrlInvalid : !htmlContent.trim());

  const TabButton: React.FC<{ type: InputType; label: string }> = ({ type, label }) => (
    <button
      onClick={() => setInputType(type)}
      disabled={isLoading}
      className={`px-4 py-2 text-sm font-medium rounded-t-md focus:outline-none transition-colors duration-200 ${
        inputType === type
          ? 'bg-white border-gray-300 border-l border-t border-r -mb-px'
          : 'bg-gray-100 text-gray-500 hover:bg-gray-200 border-b border-gray-300'
      }`}
      aria-selected={inputType === type}
      role="tab"
    >
      {label}
    </button>
  );

  return (
    <div className="w-full max-w-4xl mx-auto my-8 px-4">
      <div className="flex" role="tablist" aria-label="Input method">
        <TabButton type="url" label="Analyze by URL" />
        <TabButton type="html" label="Paste HTML Source" />
        <div className="flex-grow border-b border-gray-300"></div>
      </div>
      <div className="p-6 border border-gray-300 rounded-b-md rounded-tr-md bg-white">
        {inputType === 'url' && (
          <div className="flex flex-col space-y-4" role="tabpanel">
            <label htmlFor="url-input" className="text-gray-600 font-medium">
              Enter a public URL
            </label>
            <input
              id="url-input"
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              className={`w-full p-4 border rounded-md bg-gray-50 focus:outline-none focus:ring-2 transition ${
                isUrlInvalid ? 'border-red-500 ring-red-300' : 'border-gray-300 focus:ring-gray-400'
              }`}
              disabled={isLoading}
              aria-invalid={isUrlInvalid}
              aria-describedby={isUrlInvalid ? "url-error" : undefined}
            />
            {isUrlInvalid && <p id="url-error" className="text-sm text-red-600">Please enter a valid URL (e.g., https://example.com).</p>}
          </div>
        )}

        {inputType === 'html' && (
          <div className="flex flex-col space-y-4" role="tabpanel">
            <label htmlFor="html-input" className="text-gray-600 font-medium">
              Paste Page Source (HTML)
            </label>
            <textarea
              id="html-input"
              value={htmlContent}
              onChange={(e) => setHtmlContent(e.target.value)}
              placeholder="<html>...</html>"
              className="w-full h-64 p-4 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 transition"
              disabled={isLoading}
            />
          </div>
        )}
      </div>

      <div className="mt-6 flex justify-end">
        <button
          onClick={onSubmit}
          disabled={isSubmitDisabled}
          className="px-6 py-3 bg-gray-800 text-white font-semibold rounded-md hover:bg-gray-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
        >
          {isLoading ? 'Analyzing...' : 'Analyze'}
        </button>
      </div>
    </div>
  );
};

export default InputForm;
