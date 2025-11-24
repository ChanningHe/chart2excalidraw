import * as d3Scale from 'd3-scale';
import type { ChartData } from './parser';
import { createRectangle, createLine, createText, createEllipse, COLORS } from './excalidrawUtils';

export interface ChartConfig {
  title: string;
  width: number;
  height: number;
  type: 'bar' | 'line';
}

const MARGIN = { top: 60, right: 20, bottom: 60, left: 60 };

export const generateBarChart = (data: ChartData, config: ChartConfig) => {
  const elements: any[] = [];
  const { width, height } = config;
  const innerWidth = width - MARGIN.left - MARGIN.right;
  const innerHeight = height - MARGIN.top - MARGIN.bottom;

  // Scales
  const x0 = d3Scale.scaleBand()
    .domain(data.categories)
    .range([0, innerWidth])
    .padding(0.2);

  const x1 = d3Scale.scaleBand()
    .domain(data.series.map(s => s.name))
    .range([0, x0.bandwidth()])
    .padding(0.05);

  const maxY = Math.max(...data.series.flatMap(s => s.data));
  const y = d3Scale.scaleLinear()
    .domain([0, maxY])
    .nice()
    .range([innerHeight, 0]);

  const startX = MARGIN.left;
  const startY = MARGIN.top;

  // Title
  if (config.title) {
    const titleWidth = config.title.length * 24 * 0.6;
    elements.push(createText(width / 2 - titleWidth / 2, 20, config.title, { fontSize: 24, textAlign: 'center' }));
  }

  // Axes
  // Y Axis Line
  elements.push(createLine(startX, startY, [[0, 0], [0, innerHeight]], { strokeWidth: 2 }));
  // X Axis Line
  elements.push(createLine(startX, startY + innerHeight, [[0, 0], [innerWidth, 0]], { strokeWidth: 2 }));

  // Y Axis Ticks & Labels
  const yTicks = y.ticks(5);
  yTicks.forEach(tick => {
    const yPos = y(tick);
    // Tick line
    elements.push(createLine(startX - 5, startY + yPos, [[0, 0], [5, 0]], { strokeWidth: 1 }));
    // Label
    const label = tick.toString();
    // Approximate text width to align right
    const textWidth = label.length * 10; 
    elements.push(createText(startX - 10 - textWidth, startY + yPos - 10, label, { fontSize: 16, textAlign: 'right' }));
    
    // Grid line (optional, light)
    if (tick !== 0) {
        elements.push(createLine(startX, startY + yPos, [[0, 0], [innerWidth, 0]], { strokeColor: '#ced4da', strokeStyle: 'dashed' }));
    }
  });

  // X Axis Labels
  data.categories.forEach(cat => {
    const xPos = x0(cat);
    if (xPos !== undefined) {
        const labelX = startX + xPos + x0.bandwidth() / 2;
        const labelY = startY + innerHeight + 10;
        const labelWidth = cat.length * 10; // Approx
        elements.push(createText(labelX - labelWidth/2, labelY, cat, { fontSize: 16, textAlign: 'center' }));
    }
  });

  // Bars
  data.categories.forEach((cat, i) => {
    const categoryX = x0(cat) || 0;
    
    data.series.forEach((series, j) => {
        const val = series.data[i];
        const barHeight = innerHeight - y(val);
        const barX = startX + categoryX + (x1(series.name) || 0);
        const barY = startY + y(val);
        
        elements.push(createRectangle(barX, barY, x1.bandwidth(), barHeight, {
            backgroundColor: COLORS[j % COLORS.length],
            fillStyle: 'hachure',
            strokeWidth: 1,
            roughness: 1
        }));
    });
  });

  // Legend - calculate total width first to center it
  const legendStartY = height - 30;
  const legendItemSpacing = 30;
  const legendBoxSize = 20;
  const legendTextOffset = 25;
  
  // Calculate total legend width
  let totalLegendWidth = 0;
  data.series.forEach((series, i) => {
      const textWidth = series.name.length * 16 * 0.6; // fontSize 16
      totalLegendWidth += legendBoxSize + legendTextOffset + textWidth;
      if (i < data.series.length - 1) {
          totalLegendWidth += legendItemSpacing;
      }
  });
  
  // Center the legend
  let legendCurrentX = (width - totalLegendWidth) / 2;
  
  data.series.forEach((series, i) => {
      const color = COLORS[i % COLORS.length];
      // Vertically center the box with text
      elements.push(createRectangle(legendCurrentX, legendStartY + 2, legendBoxSize, legendBoxSize, { backgroundColor: color, fillStyle: 'hachure' }));
      elements.push(createText(legendCurrentX + legendTextOffset, legendStartY, series.name, { fontSize: 16 }));
      const textWidth = series.name.length * 16 * 0.6;
      legendCurrentX += legendBoxSize + legendTextOffset + textWidth + legendItemSpacing;
  });

  return elements;
};

export const generateLineChart = (data: ChartData, config: ChartConfig) => {
  const elements: any[] = [];
  const { width, height } = config;
  const innerWidth = width - MARGIN.left - MARGIN.right;
  const innerHeight = height - MARGIN.top - MARGIN.bottom;

  // Scales
  const x = d3Scale.scalePoint()
    .domain(data.categories)
    .range([0, innerWidth])
    .padding(0.5);

  const maxY = Math.max(...data.series.flatMap(s => s.data));
  const y = d3Scale.scaleLinear()
    .domain([0, maxY])
    .nice()
    .range([innerHeight, 0]);

  const startX = MARGIN.left;
  const startY = MARGIN.top;

  // Title
  if (config.title) {
     const titleWidth = config.title.length * 24 * 0.6;
     elements.push(createText(width / 2 - titleWidth / 2, 20, config.title, { fontSize: 24, textAlign: 'center' }));
  }

  // Axes
  elements.push(createLine(startX, startY, [[0, 0], [0, innerHeight]], { strokeWidth: 2 }));
  elements.push(createLine(startX, startY + innerHeight, [[0, 0], [innerWidth, 0]], { strokeWidth: 2 }));

  // Y Axis Ticks
  y.ticks(5).forEach(tick => {
      const yPos = y(tick);
      elements.push(createLine(startX - 5, startY + yPos, [[0, 0], [5, 0]], { strokeWidth: 1 }));
      const label = tick.toString();
      const textWidth = label.length * 10;
      elements.push(createText(startX - 10 - textWidth, startY + yPos - 10, label, { fontSize: 16, textAlign: 'right' }));
      
      if (tick !== 0) {
        elements.push(createLine(startX, startY + yPos, [[0, 0], [innerWidth, 0]], { strokeColor: '#ced4da', strokeStyle: 'dashed' }));
      }
  });

  // X Axis Labels
  data.categories.forEach(cat => {
      const xPos = x(cat);
      if (xPos !== undefined) {
          const labelX = startX + xPos;
          const labelY = startY + innerHeight + 10;
          const labelWidth = cat.length * 10;
          elements.push(createText(labelX - labelWidth/2, labelY, cat, { fontSize: 16, textAlign: 'center' }));
      }
  });

  // Lines
  data.series.forEach((series, i) => {
      const points: [number, number][] = [];
      series.data.forEach((val, index) => {
          const cat = data.categories[index];
          const cx = x(cat) || 0;
          const cy = y(val);
          points.push([cx, cy]);
      });

      const color = COLORS[i % COLORS.length];

      // Draw the connected line
      // Excalidraw line points are relative to the first point (x,y) usually?
      // Actually createLine implementation expects points relative to x,y. 
      // But if we pass absolute points to a generic path generator it might be easier.
      // My createLine takes x,y and points. Let's normalize points to be relative to the first point.
      
      if (points.length > 0) {
          const firstPoint = points[0];
          const relativePoints: [number, number][] = points.map(p => [p[0] - firstPoint[0], p[1] - firstPoint[1]]);
          
          elements.push(createLine(startX + firstPoint[0], startY + firstPoint[1], relativePoints, {
              strokeColor: color,
              strokeWidth: 2,
              roughness: 2,
              strokeSharpness: 'round'
          }));

          // Draw dots at points
          points.forEach(p => {
             elements.push(createEllipse(startX + p[0] - 4, startY + p[1] - 4, 8, 8, { backgroundColor: color, fillStyle: 'solid', strokeWidth: 0 }));
          });
      }
  });

  // Legend - calculate total width first to center it
  const legendStartY = height - 30;
  const legendItemSpacing = 30;
  const legendLineWidth = 20;
  const legendTextOffset = 25;
  
  // Calculate total legend width
  let totalLegendWidth = 0;
  data.series.forEach((series, i) => {
      const textWidth = series.name.length * 16 * 0.6; // fontSize 16
      totalLegendWidth += legendLineWidth + legendTextOffset + textWidth;
      if (i < data.series.length - 1) {
          totalLegendWidth += legendItemSpacing;
      }
  });
  
  // Center the legend
  let legendCurrentX = (width - totalLegendWidth) / 2;
  
  data.series.forEach((series, i) => {
      const color = COLORS[i % COLORS.length];
      elements.push(createLine(legendCurrentX, legendStartY + 10, [[0,0], [legendLineWidth,0]], { strokeColor: color, strokeWidth: 2 }));
      elements.push(createEllipse(legendCurrentX + legendLineWidth/2 - 2, legendStartY + 8, 4, 4, { backgroundColor: color, fillStyle: 'solid', strokeWidth: 0 }));
      
      elements.push(createText(legendCurrentX + legendTextOffset, legendStartY, series.name, { fontSize: 16 }));
      const textWidth = series.name.length * 16 * 0.6;
      legendCurrentX += legendLineWidth + legendTextOffset + textWidth + legendItemSpacing;
  });

  return elements;
};

