import { TestCase } from '../types';

const escapeCsvCell = (cell: any): string => {
  const cellStr = String(cell ?? '').trim();
  if (cellStr.includes(',') || cellStr.includes('"') || cellStr.includes('\n')) {
    return `"${cellStr.replace(/"/g, '""')}"`;
  }
  return cellStr;
};

const downloadFile = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const exportToCSV = (testCases: TestCase[]): void => {
  if (testCases.length === 0) return;
  const headers = ['id', 'title', 'objective', 'preconditions', 'steps', 'expectedResult', 'status', 'notes'];
  const csvRows = [headers.join(',')];

  testCases.forEach(tc => {
    const row = [
      tc.id,
      tc.title,
      tc.objective,
      tc.preconditions.join('\n'),
      tc.steps.join('\n'),
      tc.expectedResult,
      tc.status,
      tc.notes || ''
    ].map(escapeCsvCell);
    csvRows.push(row.join(','));
  });

  const csvString = csvRows.join('\n');
  const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
  downloadFile(blob, 'test-cases.csv');
};

export const exportToJSON = (testCases: TestCase[]): void => {
  if (testCases.length === 0) return;
  const dataStr = JSON.stringify(testCases, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  downloadFile(blob, 'test-cases.json');
};
