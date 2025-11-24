# Chart to Excalidraw

A simple tool to generate Excalidraw-style charts (Bar and Line) from tabular data.

## Usage

1. **Paste Data**: Copy your data from Excel, Google Sheets, or CSV.
   - Supported formats: Tab-separated or Comma-separated.
   - First row should be headers.
   - First column should be categories (X-axis).
   
   Example:
   ```
   Category	Series A	Series B	Series C
   Item 1	23	45	67
   Item 2	34	56	78
   Item 3	45	67	89
   ```

2. **Configure Chart**:
   - Select **Bar Chart** or **Line Chart**.
   - Adjust Title, Width, and Height.

3. **Generate**: Click the "Generate Chart" button to create the Excalidraw code.

4. **Copy & Paste**:
   - Click **Copy to Clipboard**.
   - Go to [Excalidraw.com](https://excalidraw.com).
   - Press `Ctrl+V` (or `Cmd+V`) to paste the chart.

## Development

```bash
npm install
npm run dev
```

## Tech Stack
- React + Vite + TypeScript
- d3-scale (for calculating chart positions)
- Papaparse (for data parsing)
