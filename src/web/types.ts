export interface BrowserLocationLike {
  readonly hash: string;
  readonly pathname: string;
  readonly search: string;
}

export type OpenUrl = (url: string, target: string, features: string) => unknown;

export interface WebRectLike {
  readonly height: number;
  readonly left: number;
  readonly top: number;
  readonly width: number;
}

export interface WebElementLike {
  readonly children: ArrayLike<WebElementLike>;
  readonly getBoundingClientRect: () => WebRectLike;
}
