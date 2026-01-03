
export enum AppState {
  TREE = 'TREE',
  EXPLODE = 'EXPLODE'
}

export enum ColorTheme {
  PINK = 'PINK',
  GOLD = 'GOLD',
  BLUE = 'BLUE',
  PURPLE = 'PURPLE'
}

export interface GestureData {
  isActive: boolean;
  x: number;
  y: number;
  isPinching: boolean;
  isThumbUp: boolean;
  fingerCount: number;
  handSize: number;
  handRotation: number;
}

// Fix: Add global JSX catch-all to allow standard HTML tags (div, button, etc.) 
// and Three.js elements (group, mesh, etc.) which were not being recognized.
declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elem: string]: any;
    }
  }
}
