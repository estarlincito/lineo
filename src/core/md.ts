/* eslint-disable security/detect-non-literal-fs-filename */
import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { cwd } from 'dirplus';
import { doGlob } from 'doglob';

import { writer } from './writer.js';

/** Options for Markdown file generation. */
export interface Options {
  /** Custom output file name. @default 'code.md' */
  outFile?: string;
  /** Custom output directory. @default 'docs' */
  outDir?: string;
}

/**
 * Generates a Markdown file with code from files matching the given patterns.
 * @param patterns - Array of glob patterns to match files.
 * @param options - Options for output file and directory.
 * @returns Promise that resolves when the Markdown file is written.
 */
export const generateMarkdown = async (
  patterns: string[],
  options: Options = {},
) => {
  const files = await doGlob(patterns);
  const { outFile = 'code.md', outDir = 'docs' } = options;

  writer.outFile(outFile).outDir(outDir);

  const fileContents = await Promise.all(
    files.map(async (file) => ({
      content: await readFile(cwd(file), 'utf-8'),
      file,
    })),
  );

  for (const { file, content } of fileContents) {
    writer
      .line(`<!-- ${file} -->\n`)
      .line(`\`\`\`${path.extname(file).slice(1) || 'text'}\n`)
      .line(content)
      .line('```')
      .line('\n\n');
  }

  await writer.write();
};
