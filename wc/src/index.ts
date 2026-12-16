import { Buffer } from "node:buffer";
import fs from "node:fs";

type Options = {
  flags: string[];
  file: string;
};

type Counts = {
  lines: number;
  words: number;
  chars: number;
  bytes: number;
};

function count(data: string): Counts {
  return {
    lines: countLines(data),
    words: countWords(data),
    chars: countChars(data),
    bytes: countBytes(data),
  };
}

function readArgs(args: string[]): Options {
  const flags: string[] = [];
  let file: string | undefined;
  for (const arg of args) {
    if (arg.startsWith("-")) {
      flags.push(arg);
    } else if (file === undefined) {
      file = arg;
    } else {
      throw new Error("Only one file is sup[orted fow now");
    }
  }

  if (file === undefined) {
    throw new Error("missing file name");
  }

  return { flags, file };
}

function print(counts: Counts, options: Options): void {
  const { flags, file } = options;
  const parts: number[] = [];

  if (flags.includes("-l")) parts.push(counts.lines);
  if (flags.includes("-w")) parts.push(counts.words);
  if (flags.includes("-m")) parts.push(counts.chars);
  if (flags.includes("-c")) parts.push(counts.bytes);

  if (flags.length === 0) {
    parts.push(counts.lines, counts.words, counts.bytes);
  }

  console.log(`${parts.join(" ")} ${file}`);
}

function readFile(file: string): string {
  const data = fs.readFileSync(file, "utf-8");
  return data;
}

function countBytes(data: string): number {
  return Buffer.byteLength(data);
}

function countChars(data: string): number {
  let count = 0;
  for (const char of data) {
    count += 1;
  }
  return count;
}

function countLines(data: string): number {
  let count = 0;
  for (const char of data) {
    if (char === "\n") {
      count += 1;
    }
  }
  return count;
}

function countWords(data: string): number {
  let inside = false;
  let count = 0;
  for (const char of data) {
    if (!isWhiteSpace(char)) {
      if (!inside) {
        count += 1;
      }
      inside = true;
    } else {
      inside = false;
    }
  }
  return count;
}

function isWhiteSpace(char: string): boolean {
  return char === " " || char === "\n" || char === "\r" || char === "\t";
}
const options = readArgs(process.argv.slice(2));
const data = readFile(options.file);
const counts = count(data);
print(counts, options);
