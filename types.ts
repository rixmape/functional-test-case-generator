
export type TestStatus = 'Not Run' | 'Passed' | 'Failed' | 'Blocked';

export interface TestCase {
  id: string;
  title: string;
  objective: string;
  preconditions: string[];
  steps: string[];
  expectedResult: string;
  status: TestStatus;
  notes?: string;
}

export interface Scope {
  id: string;
  label: string;
  description: string;
}
