export type DropZoneKind = 'after' | 'before' | 'inside';

export interface Rect {
  readonly height: number;
  readonly width: number;
  readonly x: number;
  readonly y: number;
}
