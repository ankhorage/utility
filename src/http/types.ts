export type FetchLike = (input: string | URL, init?: RequestInit) => Promise<Response>;

export interface JsonHttpResponse<TValue = unknown> {
  readonly response: Response;
  readonly value: TValue;
}

export interface ParsedJsonRequestOptions<TValue> {
  readonly input: string;
  readonly init?: RequestInit;
  readonly label?: string;
  readonly parse: (value: unknown) => TValue;
  readonly request: (input: string, init?: RequestInit) => Promise<Response>;
  readonly assertSafe?: (value: unknown) => void;
  readonly createHttpError?: (value: unknown, response: Response) => Error;
}

export interface TrustedHttpRequestInit {
  readonly headers: Readonly<Record<string, string>>;
  readonly method: string;
  readonly body?: string;
}

export interface TrustedHttpRequestOptions {
  readonly blockedHostnames?: ReadonlySet<string>;
  readonly fetcher?: FetchLike;
  readonly maxResponseBytes?: number;
  readonly timeoutMs?: number;
}

export interface TrustedHttpResponse {
  readonly status: number;
  text(): Promise<string>;
}

export interface WaitForHttpOptions {
  readonly timeoutMs: number;
  readonly fetcher?: FetchLike;
  readonly intervalMs?: number;
  readonly isReady?: (response: Response) => boolean;
  readonly now?: () => number;
  readonly sleep?: (delayMs: number) => Promise<void>;
}
