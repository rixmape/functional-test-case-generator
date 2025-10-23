
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-8 text-center border-b border-gray-200">
      <h1 className="text-4xl font-bold text-gray-800">Functional Test Case Generator</h1>
      <p className="mt-2 text-lg text-gray-500">Analyze page source with Gemini to create test cases.</p>
    </header>
  );
};

export default Header;
