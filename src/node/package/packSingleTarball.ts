import { readdirSync } from 'node:fs';
import { join } from 'node:path';

import { runBunCommand } from '../../bun/process/runBunCommand.js';

/***
 * Pack one package with `npm pack --ignore-scripts` into a destination directory and return the
 * path of its only tarball. The npm cache is redirected to the supplied directory.
 */
export function packSingleTarball(options: PackSingleTarballOptions): string {
  runBunCommand({
    command: 'npm',
    args: [
      'pack',
      '--ignore-scripts',
      '--silent',
      '--pack-destination',
      options.destinationDirectory,
    ],
    cwd: options.sourceDirectory,
    env: { npm_config_cache: options.cacheDirectory },
  });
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
