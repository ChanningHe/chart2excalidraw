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
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deploy to Vercel

### Option 1: Deploy via Vercel Dashboard
1. Push your code to GitHub/GitLab/Bitbucket
2. Visit [vercel.com](https://vercel.com)
3. Click "Add New Project"
4. Import your repository
5. Click "Deploy"

### Option 2: Deploy via CLI
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### One-Click Deploy
Click the button below to deploy your own instance:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/chart2excalidraw)

## Tech Stack
- React + Vite + TypeScript
- d3-scale (for calculating chart positions)
- Papaparse (for data parsing)

## License
MIT
