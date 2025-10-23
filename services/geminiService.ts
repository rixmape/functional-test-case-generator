import { GoogleGenAI, Type } from "@google/genai";
import { TestCase, Scope } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const scopeSchema = {
  type: Type.OBJECT,
  properties: {
    id: { type: Type.STRING, description: 'A unique slug-like identifier for the functionality, e.g., user-auth-form.' },
    label: { type: Type.STRING, description: 'A short, user-friendly label for the functionality.' },
    description: { type: Type.STRING, description: 'A brief one-sentence description of what the functionality is.' },
  },
  required: ['id', 'label', 'description']
};

export const generateScopes = async (htmlContent: string): Promise<Scope[]> => {
  if (!htmlContent.trim()) {
    throw new Error("HTML content cannot be empty.");
  }

  const prompt = `
    Analyze the following HTML page source. Identify the main, distinct, and testable user-facing functionalities or components. 
    Examples of functionalities include 'User Authentication Form', 'Product Search Feature', 'Main Navigation Menu', 'Shopping Cart Interaction'.
    For each functionality, provide a unique ID, a short label, and a one-sentence description.
    Return the result as a JSON object with a 'scopes' array.

    HTML Source:
    \`\`\`html
    ${htmlContent}
    \`\`\`
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            scopes: {
              type: Type.ARRAY,
              items: scopeSchema
            }
          },
          required: ['scopes']
        },
        temperature: 0.1,
      },
    });

    const parsedJson = JSON.parse(response.text.trim());
    if (parsedJson && parsedJson.scopes && Array.isArray(parsedJson.scopes)) {
      return parsedJson.scopes as Scope[];
    } else {
      throw new Error("Invalid JSON structure for scopes received from API.");
    }
  } catch (error) {
    console.error("Error generating scopes:", error);
    throw new Error(error instanceof Error ? `Failed to generate scopes: ${error.message}` : "An unknown error occurred while generating scopes.");
  }
};


const testCaseSchema = {
  type: Type.OBJECT,
  properties: {
    id: { type: Type.STRING, description: 'A unique identifier for the test case, e.g., TC-001.' },
    title: { type: Type.STRING, description: 'A concise, descriptive title for the test case.' },
    objective: { type: Type.STRING, description: 'A brief statement about what this test case is intended to verify.' },
    preconditions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'A list of conditions that must be true before executing the test steps.'
    },
    steps: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'A sequential list of actions to perform to execute the test.'
    },
    expectedResult: { type: Type.STRING, description: 'The expected outcome after executing the test steps.' }
  },
  required: ['id', 'title', 'objective', 'steps', 'expectedResult']
};

export const generateTestCases = async (htmlContent: string, selectedScopes: string[], numberOfTestCases?: number): Promise<TestCase[]> => {
  if (!htmlContent.trim()) {
    throw new Error("HTML content cannot be empty.");
  }
  if (selectedScopes.length === 0) {
    throw new Error("At least one scope must be selected.");
  }

  let prompt = `
    Analyze the following HTML page source and generate a comprehensive set of functional test cases.
    The test cases should cover major user interactions, form submissions, navigation, and validation.
    
    CRITICAL: Focus specifically on the functionalities related to the following scopes: ${selectedScopes.join(', ')}.

    For each interactive element like buttons, links, forms, and inputs within those scopes, create relevant test cases.
    Focus on positive and negative test scenarios.`;

  if (numberOfTestCases && numberOfTestCases > 0) {
    prompt += `\n\nIMPORTANT: Please generate approximately ${numberOfTestCases} test cases. If you cannot generate that many relevant cases, generate as many high-quality ones as you can.`;
  }
  
  prompt += `\n\nReturn the output as a JSON object with a "testCases" array.

    HTML Source:
    \`\`\`html
    ${htmlContent}
    \`\`\`
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            testCases: {
              type: Type.ARRAY,
              items: testCaseSchema
            }
          },
          required: ['testCases']
        },
        temperature: 0.2,
      },
    });

    const jsonString = response.text.trim();
    const parsedJson = JSON.parse(jsonString);

    if (parsedJson && parsedJson.testCases && Array.isArray(parsedJson.testCases)) {
      return parsedJson.testCases as TestCase[];
    } else {
      throw new Error("Invalid JSON structure received from API.");
    }
  } catch (error) {
    console.error("Error generating test cases:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate test cases: ${error.message}`);
    }
    throw new Error("An unknown error occurred while generating test cases.");
  }
};