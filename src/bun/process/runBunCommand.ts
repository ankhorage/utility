/***
 * Run a Bun child process synchronously with CI semantics and return its captured stdout.
 * Environment overrides apply on top of the ambient environment, and a non-zero exit throws an
 * error that retains both stdout and stderr.
 */
export function runBunCommand(options: RunBunCommandOptions): string {
  const result = Bun.spawnSync({
    cmd: [options.command, ...(options.args ?? [])],
    cwd: options.cwd,
    env: { ...Bun.env, CI: '1', ...options.env },
    stderr: 'pipe',
    stdout: 'pipe',
  });
  const stdout = result.stdout.toString();
  if (result.exitCode !== 0) {
    const label = options.label ?? [options.command, ...(options.args ?? [])].join(' ');
    throw new Error(
      `${label} failed with exit code ${result.exitCode}:\n${stdout}\n${result.stderr.toString()}`,
    );
  }
  return stdout;
}

interface RunBunCommandOptions {
  readonly args?: readonly string[];
  readonly command: string;
  readonly cwd: string;
  readonly env?: Readonly<Record<string, string>>;
  readonly label?: string;
}
