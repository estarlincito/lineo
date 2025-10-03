import { Lineo } from './lineo.js';

/**
 * A pre-instantiated Lineo instance for quick file writing.
 * @example
 * ```typescript
 * import { writer } from 'lineo';
 * await writer.outDir('docs').outFile('notes.txt').line('Note 1').write();
 * ```
 */
export const writer = new Lineo();
