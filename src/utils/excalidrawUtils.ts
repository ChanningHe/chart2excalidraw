import { nanoid } from 'nanoid';

export const DEFAULT_FONT_FAMILY = 1; // Virgil
export const DEFAULT_FONT_SIZE = 16;

const baseOptions = () => ({
  id: nanoid(),
  x: 0,
  y: 0,
  angle: 0,
  strokeColor: '#000000',
  backgroundColor: 'transparent',
  fillStyle: 'hachure' as const,
  strokeWidth: 1,
  strokeStyle: 'solid' as const,
  roughness: 1,
  opacity: 100,
  groupIds: [],
  frameId: null,
  roundness: null,
  seed: Math.floor(Math.random() * 2147483647),
  version: 1,
  versionNonce: Math.floor(Math.random() * 2147483647),
  isDeleted: false,
  boundElements: null,
  updated: Date.now(),
  link: null,
  locked: false,
});

export const createRectangle = (
  x: number,
  y: number,
  width: number,
  height: number,
  options: any = {}
): any => {
  return {
    ...baseOptions(),
    type: 'rectangle',
    x,
    y,
    width,
    height,
    ...options,
  };
};

export const createLine = (
  x: number,
  y: number,
  points: [number, number][],
  options: any = {}
): any => {
  // Calculate bounding box
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const width = Math.max(...xs, 0) - Math.min(...xs, 0);
  const height = Math.max(...ys, 0) - Math.min(...ys, 0);

  return {
    ...baseOptions(),
    type: 'line',
    x,
    y,
    width: width || 1,
    height: height || 1,
    points: points,
    lastCommittedPoint: null,
    startBinding: null,
    endBinding: null,
    startArrowhead: null,
    endArrowhead: null,
    ...options,
  };
};

export const createText = (
  x: number,
  y: number,
  text: string,
  options: any = {}
): any => {
  const fontSize = options.fontSize || DEFAULT_FONT_SIZE;
  const fontFamily = options.fontFamily || DEFAULT_FONT_FAMILY;
  
  return {
    ...baseOptions(),
    type: 'text',
    x,
    y,
    width: text.length * fontSize * 0.6,
    height: fontSize * 1.2,
    text,
    fontSize,
    fontFamily,
    textAlign: options.textAlign || 'left',
    verticalAlign: options.verticalAlign || 'top',
    baseline: fontSize,
    containerId: null,
    originalText: text,
    lineHeight: 1.25,
    ...options,
  };
};

export const createEllipse = (
    x: number,
    y: number,
    width: number,
    height: number,
    options: any = {}
): any => {
    return {
        ...baseOptions(),
        type: 'ellipse',
        x,
        y,
        width,
        height,
        ...options,
    };
}

export const COLORS = [
    "#e03131", // Red
    "#2f9e44", // Green
    "#1971c2", // Blue
    "#f08c00", // Orange
    "#9c36b5", // Purple
    "#099268", // Teal
    "#3b5bdb", // Indigo
];
