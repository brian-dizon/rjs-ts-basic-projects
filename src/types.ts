export interface ColorValue {
  rgb: number[];
  alpha: number;
  type: string;
  weight: number;
  hex: string;
}

export interface SingleColorProps {
  rgb: number[];
  weight: number;
  index: number;
  hexColor: string;
}
