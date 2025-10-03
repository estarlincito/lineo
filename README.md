# lineo 📝

[![NPM version](https://img.shields.io/npm/v/lineo.svg?style=flat)](https://npmjs.org/package/lineo)

> A friendly utility to build and write text files line by line in Node.js! 🚀

---

## Features ✨

- 📄 Builds text files with a simple, fluent interface.
- 🛠️ Writes files to any directory, creating it if needed.
- 🔗 Supports chaining methods for easy file creation.
- 🧩 TypeScript support for a modern development experience.
- ⚡ Lightweight and fast for CLI or script usage.

---

## Installation 📲

Get started in seconds! Install `lineo` with your favorite package manager:

```bash
npm install lineo
# or
pnpm add lineo
# or
yarn add lineo
```

---

## Usage 🎉

Use `lineo` to create and write text files effortlessly, either via CLI or API.

### CLI

Run `lineo` commands to generate Markdown files or write custom text files.

```bash
# Generate a Markdown file from TypeScript files
lineo md "src/**/*.ts" --outFile code.md --outDir docs

# Write custom lines to a text file
lineo write "Hello" "World" --outFile notes.txt --outDir docs

# Show version
lineo --version

# Show help
lineo --help
```

### API

- **`Lineo`** (class)  
  📝 Creates a file writer to build and save text files line by line.  
  Methods: `line`, `content`, `outDir`, `outFile`, `getConfig`, `write`.

  ```typescript
  import { Lineo } from 'lineo';

  await new Lineo()
    .outDir('output')
    .outFile('example.txt')
    .line('Hello, world!')
    .line('This is a test.')
    .write(); // Creates output/example.txt with two lines
  ```

- **`writer: Lineo`**  
  🔎 A pre-instantiated `Lineo` instance for quick access.

  ```typescript
  import { writer } from 'lineo';

  await writer.outDir('docs').outFile('notes.txt').line('Note 1').write(); // Creates docs/notes.txt with one line
  ```

---

## License 📄

MIT License – see [LICENSE](LICENSE).  
**Author:** Estarlin R ([estarlincito.com](https://estarlincito.com))
