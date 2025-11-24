import Papa from 'papaparse';

export interface ChartData {
  categories: string[];
  series: {
    name: string;
    data: number[];
  }[];
  headers: string[];
}

export const parseData = (input: string): ChartData => {
  // Try to detect delimiter (tab or comma)
  const firstLine = input.trim().split('\n')[0];
  const delimiter = firstLine.includes('\t') ? '\t' : ',';

  const parsed = Papa.parse<string[]>(input.trim(), {
    delimiter: delimiter,
    header: false, // We handle headers manually to ensure structure
    skipEmptyLines: true,
  });

  if (parsed.errors.length > 0 || parsed.data.length < 2) {
     // Fallback for simple copy-paste from spreadsheets which might just be spaces if not TSV
     // But PapaParse usually handles it. If it failed, return empty.
     console.error("Parse error", parsed.errors);
     return { categories: [], series: [], headers: [] };
  }

  const rawData = parsed.data;
  const headers = rawData[0];
  const categoryHeader = headers[0];
  const seriesHeaders = headers.slice(1);

  const categories: string[] = [];
  const seriesData: number[][] = seriesHeaders.map(() => []);

  // Iterate rows starting from index 1
  for (let i = 1; i < rawData.length; i++) {
    const row = rawData[i];
    // First column is category
    categories.push(row[0]);

    // Remaining columns are numbers
    for (let j = 1; j < row.length; j++) {
      const val = parseFloat(row[j]);
      seriesData[j - 1].push(isNaN(val) ? 0 : val);
    }
  }

  const series = seriesHeaders.map((header, index) => ({
    name: header,
    data: seriesData[index],
  }));

  return {
    categories,
    series,
    headers,
  };
};

