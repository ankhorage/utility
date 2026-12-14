import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { expect, test } from 'bun:test';

import { packSingleTarball } from './index.js';

const withSandbox = (run: (root: string) => void): void => {
  const root = mkdtempSync(join(tmpdir(), 'pack-single-tarball-'));
  try {
    run(root);
  } finally {
    rmSync(root, { force: true, recursive: true });
  }
};

const createPackage = (root: string): string => {
  const sourceDirectory = join(root, 'source');
  mkdirSync(sourceDirectory);
  writeFileSync(
    join(sourceDirectory, 'package.json'),
    JSON.stringify({
      name: 'pack-fixture',
      version: '1.0.0',
      scripts: { prepack: "node -e \"require('fs').writeFileSync('prepack-ran','1')\"" },
    }),
  );
  return sourceDirectory;
};

test('packs one tarball into the destination without running lifecycle scripts', () =>
  withSandbox((root) => {
    const sourceDirectory = createPackage(root);
    const destinationDirectory = join(root, 'out');
    const cacheDirectory = join(root, 'cache');
    mkdirSync(destinationDirectory);

    const tarball = packSingleTarball({ cacheDirectory, destinationDirectory, sourceDirectory });

    expect(tarball).toBe(join(destinationDirectory, 'pack-fixture-1.0.0.tgz'));
    expect(existsSync(tarball)).toBe(true);
    expect(existsSync(join(sourceDirectory, 'prepack-ran'))).toBe(false);
    expect(existsSync(cacheDirectory)).toBe(true);
  }));

test('throws when the destination does not contain exactly one tarball', () =>
  withSandbox((root) => {
    const sourceDirectory = createPackage(root);
    const destinationDirectory = join(root, 'out');
    mkdirSync(destinationDirectory);
    writeFileSync(join(destinationDirectory, 'stale-0.0.0.tgz'), '');

    expect(() =>
      packSingleTarball({
        cacheDirectory: join(root, 'cache'),
        destinationDirectory,
        sourceDirectory,
      }),
    ).toThrow(/exactly one packed tarball/);
  }));

test('throws with captured diagnostics when npm pack fails', () =>
  withSandbox((root) => {
    const sourceDirectory = join(root, 'empty');
    mkdirSync(sourceDirectory);
    const destinationDirectory = join(root, 'out');
    mkdirSync(destinationDirectory);

    expect(() =>
      packSingleTarball({
        cacheDirectory: join(root, 'cache'),
        destinationDirectory,
        sourceDirectory,
      }),
    ).toThrow(/npm pack --ignore-scripts .* failed with exit code/);
  }));
