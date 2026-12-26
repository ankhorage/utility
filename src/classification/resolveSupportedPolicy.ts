import { isSupportedKey } from './isSupportedKey.js';

/*** Resolve one of two policy values for supported keys and return undefined for unsupported keys. */
export function resolveSupportedPolicy<TPolicy>(args: {
  readonly active: boolean;
  readonly activePolicy: TPolicy;
  readonly inactivePolicy: TPolicy;
  readonly key: string;
  readonly explicitSupport?: Readonly<Record<string, true>>;
  readonly isPrimary: (key: string) => boolean;
}): TPolicy | undefined {
  if (!isSupportedKey(args.key, args.isPrimary, args.explicitSupport)) return undefined;
  return args.active ? args.activePolicy : args.inactivePolicy;
}
