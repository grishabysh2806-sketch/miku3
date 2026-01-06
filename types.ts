export interface Photo {
  id: number;
  url: string;
  rotation: number;
  caption?: string;
}

export interface DecorationProps {
  delay?: number;
  x: number;
  y: number;
  scale?: number;
}
