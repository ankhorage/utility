import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

/***
 * Pack one package with `npm pack --ignore-scripts` into a destination directory and return the
 * path of its only tarball. The npm cache is redirected to the supplied directory.
 */
export function packSingleTarball(options: PackSingleTarballOptions): string {
  const args = [
    'pack',
    '--ignore-scripts',
    '--silent',
    '--pack-destination',
    options.destinationDirectory,
  ];
  const result = spawnSync('npm', args, {
    cwd: options.sourceDirectory,
    encoding: 'utf8',
    env: { ...process.env, CI: '1', npm_config_cache: options.cacheDirectory },
  });
  if (result.error !== undefined || result.status !== 0) {
    const reason = result.error?.message ?? `exit code ${String(result.status)}`;
    throw new Error(
      `npm ${args.join(' ')} failed with ${reason}:\n${result.stdout}\n${result.stderr}`,
    );
  }
  const tarballs = readdirSync(options.destinationDirectory).filter((name) =>
    name.endsWith('.tgz'),
  );
  const [tarball] = tarballs;
  if (tarballs.length !== 1 || tarball === undefined) {
    throw new Error(
      `Expected exactly one packed tarball in ${options.destinationDirectory}, found ${tarballs.length}.`,
    );
  }
  return join(options.destinationDirectory, tarball);
}

interface PackSingleTarballOptions {
  readonly cacheDirectory: string;
  readonly destinationDirectory: string;
  readonly sourceDirectory: string;
}
