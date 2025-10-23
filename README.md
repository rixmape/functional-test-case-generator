# Functional Test Case Generator

This web application leverages the Google Gemini API to analyze a web page's source code (either from a live URL or pasted HTML) and automatically generate a comprehensive set of functional test cases. It streamlines the quality assurance process by providing a structured and AI-driven approach to test case creation.

## Features

-   **Analyze by URL:** Input a public URL to fetch and analyze its live HTML source.
-   **Analyze by HTML:** Directly paste HTML source code for analysis.
-   **AI-Powered Scope Detection:** Gemini identifies and suggests distinct, testable functionalities (scopes) from the source code.
-   **Selective Test Case Generation:** Users can choose which identified scopes they want to generate tests for.
-   **Detailed Test Cases:** Generates test cases with essential details like a unique ID, title, objective, preconditions, steps, and expected results.
-   **Interactive Test Management:** View test cases in a clean card grid, click to open a detailed modal, update test status (`Passed`, `Failed`, etc.), and add notes.
-   **Data Export:** Easily export the generated test cases to both `JSON` and `CSV` formats for documentation and integration with other tools.

## Tech Stack

-   **Frontend:** React, TypeScript
-   **Styling:** Tailwind CSS
-   **AI Model:** Google Gemini API (`@google/genai`)

## How It Works

1.  **Input:** The user provides a URL or pastes HTML content. The application uses a proxy to fetch content from the URL to bypass CORS issues.
2.  **Scope Analysis:** The HTML is sent to the Gemini API with a prompt asking it to identify and return a list of testable user-facing functionalities (e.g., "User Login Form", "Product Search").
3.  **User Selection:** The identified scopes are presented to the user, who selects the ones they wish to focus on.
4.  **Test Case Generation:** A second request is sent to the Gemini API, containing the HTML and the user-selected scopes. The prompt asks Gemini to generate detailed, structured functional test cases for those specific areas.
5.  **Display & Management:** The application parses the JSON response and displays the test cases. The UI allows for interactive management of each test case's status and notes.

## Setup

This is a frontend-only application designed to run in an environment where the Google Gemini API key is securely managed.

-   **API Key:** The application requires a Google Gemini API key to be available as an environment variable `process.env.API_KEY`. It is assumed that this variable is pre-configured in the execution context where the app is deployed.
