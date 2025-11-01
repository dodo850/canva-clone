
export type ElementType = 'text' | 'rect' | 'circle' | 'image';

export interface BaseElement {
  id: string;
  type: ElementType;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface TextElement extends BaseElement {
  type: 'text';
  content: string;
  fontSize: number;
  color: string;
}

export interface ShapeElement extends BaseElement {
  type: 'rect' | 'circle';
  backgroundColor: string;
}

export interface ImageElement extends BaseElement {
  type: 'image';
  src: string;
}

export type CanvasElement = TextElement | ShapeElement | ImageElement;
