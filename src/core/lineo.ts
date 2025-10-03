/* eslint-disable security/detect-non-literal-fs-filename */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

import { success } from 'lumilog';

import { handleError } from '@/utils/error.js';

/**
 * Builds and writes text files line by line to a specified directory.
 */
export class Lineo {
  readonly #lines: string[] = [];
  #content: string = '';
  #outDir: string = '';
  #outFile: string = '';

  /**
   * Adds a line of text to the file content.
   * @param line - The line to add.
   * @returns This instance for chaining.
   */
  line(line: string) {
    this.#lines.push(line);
    return this;
  }

  /**
   * Sets additional content to append after lines, separated by a newline.
   * @param content - The content to append.
   * @returns This instance for chaining.
   */
  content(content: string) {
    this.#content = content;
    return this;
  }

  /**
   * Sets the output directory for the file.
   * @param outDir - The output directory path.
   * @returns This instance for chaining.
   */
  outDir(outDir: string) {
    this.#outDir = outDir;
    return this;
  }

  /**
   * Sets the name of the file to write.
   * @param outFile - The name of the file.
   * @returns This instance for chaining.
   */
  outFile(outFile: string) {
    this.#outFile = outFile;
    return this;
  }

  /**
   * Retrieves the current file configuration.
   * @returns Object containing the file name, lines, and output directory.
   */
  getConfig() {
    return {
      lines: this.#lines,
      outDir: this.#outDir,
      outFile: this.#outFile,
    };
  }

  /**
   * Writes the lines and content to the specified file in the output directory.
   * @throws Error if file name or output directory is not set, or if writing fails.
   */
  async write() {
    if (!this.#outFile) {
      throw handleError('File name is required');
    }
    if (!this.#outDir) {
      throw handleError('Output directory is required');
    }

    try {
      const dir = path.join(process.cwd(), this.#outDir);
      if (!existsSync(dir)) await mkdir(dir, { recursive: true });
      const contentToWrite = this.#content
        ? [...this.#lines, '', this.#content].join('\n')
        : this.#lines.join('\n');
      await writeFile(path.join(dir, this.#outFile), contentToWrite);
      success(`File ${this.#outFile} written successfully to ${this.#outDir}`);
    } catch (error: any) {
      throw handleError(`Failed to write file: ${error.message}`);
    }
  }
}
