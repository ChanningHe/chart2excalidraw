import { useState, useEffect } from 'react';
import { parseData } from './utils/parser';
import type { ChartData } from './utils/parser';
import { generateBarChart, generateLineChart } from './utils/chartGenerators';
import type { ChartConfig } from './utils/chartGenerators';
import './App.css';

const INITIAL_DATA = `Month\tRevenue\tExpenses\tProfit
Jan\t45000\t32000\t13000
Feb\t52000\t35000\t17000
Mar\t48000\t33000\t15000
Apr\t61000\t38000\t23000
May\t58000\t36000\t22000
Jun\t67000\t41000\t26000
Jul\t72000\t43000\t29000
Aug\t68000\t42000\t26000
Sep\t71000\t44000\t27000
Oct\t78000\t46000\t32000
Nov\t82000\t48000\t34000
Dec\t89000\t51000\t38000`;

type ThemeMode = 'light' | 'dark' | 'system';

function App() {
  const [inputData, setInputData] = useState(INITIAL_DATA);
  const [chartType, setChartType] = useState<'bar' | 'line'>('bar');
  const [chartTitle, setChartTitle] = useState('Annual Financial Overview');
  const [width, setWidth] = useState(1000);
  const [height, setHeight] = useState(600);
  const [generatedCode, setGeneratedCode] = useState('');
  const [copyStatus, setCopyStatus] = useState('');
  const [themeMode, setThemeMode] = useState<ThemeMode>('system');
  const [effectiveTheme, setEffectiveTheme] = useState<'light' | 'dark'>('light');

  // Detect system theme preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const updateTheme = () => {
      if (themeMode === 'system') {
        setEffectiveTheme(mediaQuery.matches ? 'dark' : 'light');
      } else {
        setEffectiveTheme(themeMode as 'light' | 'dark');
      }
    };

    updateTheme();
    
    // Listen for system theme changes
    mediaQuery.addEventListener('change', updateTheme);
    return () => mediaQuery.removeEventListener('change', updateTheme);
  }, [themeMode]);

  // Apply theme to body element
  useEffect(() => {
    if (effectiveTheme === 'dark') {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [effectiveTheme]);

  const cycleTheme = () => {
    const modes: ThemeMode[] = ['light', 'dark', 'system'];
    const currentIndex = modes.indexOf(themeMode);
    const nextIndex = (currentIndex + 1) % modes.length;
    setThemeMode(modes[nextIndex]);
  };

  const getThemeIcon = () => {
    if (themeMode === 'system') return '💻';
    if (themeMode === 'dark') return '🌙';
    return '☀️';
  };

  const getThemeLabel = () => {
    if (themeMode === 'system') return 'System';
    if (themeMode === 'dark') return 'Dark';
    return 'Light';
  };

  const generateElements = () => {
    const parsed: ChartData = parseData(inputData);
    
    const config: ChartConfig = {
      title: chartTitle,
      width,
      height,
      type: chartType,
    };
    
    if (parsed.categories.length === 0) {
      return [];
    }

    const elements = chartType === 'bar' 
      ? generateBarChart(parsed, config)
      : generateLineChart(parsed, config);
    
    return elements;
  };

  const handleGenerate = () => {
    const elements = generateElements();
    const clipboardData = {
      type: "excalidraw/clipboard",
      elements: elements,
      files: {}
    };
    const code = JSON.stringify(clipboardData, null, 2);
    setGeneratedCode(code);
    setCopyStatus('');
  };

  const handleCopy = async () => {
    if (!generatedCode) {
      setCopyStatus('Please generate first');
      setTimeout(() => setCopyStatus(''), 3000);
      return;
    }
    
    try {
      await navigator.clipboard.writeText(generatedCode);
      setCopyStatus('✓ Copied!');
      setTimeout(() => setCopyStatus(''), 3000);
    } catch (err) {
      console.error('Failed to copy:', err);
      setCopyStatus('✗ Failed');
      setTimeout(() => setCopyStatus(''), 3000);
    }
  };

  return (
    <div className={`App ${effectiveTheme === 'dark' ? 'dark-mode' : ''}`}>
      <div className="header">
        <div>
          <h1>Chart to Excalidraw</h1>
          <p className="subtitle">
            Generate Excalidraw-style charts from tabular data • 
            <a href="https://excalidraw.com/" target="_blank" rel="noopener noreferrer"> Open Excalidraw</a>
          </p>
        </div>
        <button 
          className="theme-toggle" 
          onClick={cycleTheme}
          title={`Theme: ${getThemeLabel()} (click to change)`}
        >
          <span className="theme-icon">{getThemeIcon()}</span>
          <span className="theme-label">{getThemeLabel()}</span>
        </button>
      </div>
      
      <div className="container">
        <div className="sidebar">
          <div className="control-group">
            <label>Data (Tab or Comma Separated)</label>
            <textarea 
              value={inputData} 
              onChange={(e) => setInputData(e.target.value)}
              placeholder="Paste your data here..." 
            />
          </div>

          <div className="controls">
            <div className="control-group">
              <label>Chart Type</label>
              <select value={chartType} onChange={(e) => setChartType(e.target.value as any)}>
                <option value="bar">Bar Chart</option>
                <option value="line">Line Chart</option>
              </select>
            </div>

            <div className="control-group">
              <label>Title</label>
              <input 
                type="text" 
                value={chartTitle} 
                onChange={(e) => setChartTitle(e.target.value)} 
              />
            </div>

            <div className="control-group">
              <label>Width</label>
              <input 
                type="number" 
                value={width} 
                onChange={(e) => setWidth(Number(e.target.value))} 
              />
            </div>

            <div className="control-group">
              <label>Height</label>
              <input 
                type="number" 
                value={height} 
                onChange={(e) => setHeight(Number(e.target.value))} 
              />
            </div>
            
            <button className="btn-generate" onClick={handleGenerate}>
              Generate Chart
            </button>
            
            <button className="btn-copy" onClick={handleCopy} disabled={!generatedCode}>
              {copyStatus || 'Copy to Clipboard'}
            </button>
          </div>
        </div>

        <div className="output">
          <div className="output-header">
            <h3>Generated Code</h3>
            <span className="hint">Copy and paste into excalidraw.com (Ctrl+V / Cmd+V)</span>
          </div>
          <pre className="code-output">
            {generatedCode || 'Click "Generate Chart" to see the output...'}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default App;
