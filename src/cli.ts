#!/usr/bin/env node

import { error, log } from 'lumilog';

import { generateMarkdown } from './core/md.js';
import { writer } from './core/writer.js';
import { version } from './utils/pkg.js';

const printHelp = () => {
  log(`
Usage: lineo <command> [options]

Commands:
  md <patterns...> [--outFile <file>] [--outDir <dir>]  Generate Markdown from files
  write <lines...> [--outFile <file>] [--outDir <dir>]  Write lines to a file
  --help                                               Show this help
  --version                                            Show version (v${version})

Examples:
  lineo md "src/**/*.ts" --outFile code.md --outDir docs
  lineo write "Hello" "World" --outFile notes.txt --outDir docs
  lineo --version
`);
};

const run = async () => {
  const args = process.argv.slice(2);

  if (!args.length) {
    error('No command provided');
    printHelp();
    process.exit(1);
  }

  const command = args[0];

  const getInput = (flag: string): string | undefined => {
    const i = args.findIndex((a) => a === flag);

    return i > -1 && i + 1 < args.length ? args[i + 1] : undefined;
  };

  // md command
  if (command === 'md') {
    const patterns = args.slice(1).filter((a) => !a.startsWith('--'));
    if (!patterns.length) {
      error('md command requires at least one glob pattern');
      printHelp();
      process.exit(1);
    }
    const outFile = getInput('--outFile') ?? 'code.md';
    const outDir = getInput('--outDir') ?? 'docs';

    await generateMarkdown(patterns, {
      outDir,
      outFile,
    });

    process.exit(0);
  }

  // write command
  if (command === 'write') {
    const lines = args.slice(1).filter((arg) => !arg.startsWith('--'));
    if (!lines.length) {
      error('write command requires at least one line');
      printHelp();
      process.exit(1);
    }

    const outFile = getInput('--outFile') ?? 'code.md';
    const outDir = getInput('--outDir') ?? 'docs';

    writer.outFile(outFile).outDir(outDir);
    lines.forEach((line) => writer.line(line));
    await writer.write();
    process.exit(0);
  }

  if (command === '--help' || command === '-h') {
    printHelp();
    process.exit(0);
  }

  if (command === '--version' || command === '-v') {
    log(`v${version}`);
    process.exit(0);
  }

  error(`Unknown command: ${command}`);
  printHelp();
  process.exit(1);
};

run().catch((err: Error) => {
  error(err.message);
  printHelp();
  process.exit(1);
});
