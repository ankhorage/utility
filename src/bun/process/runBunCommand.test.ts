import { tmpdir } from 'node:os';

import { expect, test } from 'bun:test';

import { runBunCommand } from './index.js';

const printEnv = (name: string) => ['-e', `process.stdout.write(process.env.${name} ?? '')`];

test('returns captured stdout and applies environment overrides', () => {
  const output = runBunCommand({
    command: process.execPath,
    args: printEnv('RUN_BUN_COMMAND_VALUE'),
    cwd: tmpdir(),
    env: { RUN_BUN_COMMAND_VALUE: 'override' },
  });

  expect(output).toBe('override');
});

test('runs with CI semantics unless overridden', () => {
  const run = (env?: Record<string, string>) =>
    runBunCommand({
      command: process.execPath,
      args: printEnv('CI'),
      cwd: tmpdir(),
      ...(env && { env }),
    });

  expect(run()).toBe('1');
  expect(run({ CI: '0' })).toBe('0');
});

test('throws with stdout and stderr when the command fails', () => {
  const script = "console.log('seen-on-stdout'); console.error('seen-on-stderr'); process.exit(3)";
  const run = () =>
    runBunCommand({ command: process.execPath, args: ['-e', script], cwd: tmpdir() });

  expect(run).toThrow(/failed with exit code 3/);
  expect(run).toThrow(/seen-on-stdout/);
  expect(run).toThrow(/seen-on-stderr/);
});

test('uses the supplied label in failure messages', () => {
  const run = () =>
    runBunCommand({
      command: process.execPath,
      args: ['-e', 'process.exit(1)'],
      cwd: tmpdir(),
      label: 'custom step',
    });

  expect(run).toThrow(/^custom step failed/);
});
