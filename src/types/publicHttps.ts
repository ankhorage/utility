export interface PublicHttpsAddress {
  readonly address: string;
  readonly family: 4 | 6;
}

export interface PublicHttpsResolvedTarget {
  readonly address: PublicHttpsAddress;
  readonly url: URL;
}

export interface PublicHttpsResponseMetadata {
  readonly location: null | string;
  readonly status: number;
}

export type PublicHttpsLookup = (hostname: string) => Promise<readonly PublicHttpsAddress[]>;

export type PublicHttpsRequest = (
  target: PublicHttpsResolvedTarget,
  method: 'GET' | 'HEAD',
  timeoutMs: number,
) => Promise<PublicHttpsResponseMetadata>;

export interface PublicHttpsValidationOptions {
  readonly lookup?: PublicHttpsLookup;
  readonly maxRedirects?: number;
  readonly request?: PublicHttpsRequest;
  readonly timeoutMs?: number;
}

export interface PublicHttpsValidationResult {
  readonly status: number;
  readonly url: string;
}
