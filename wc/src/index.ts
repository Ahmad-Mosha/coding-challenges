import { Buffer } from "node:buffer";
import fs from "node:fs";

const path: string =
  "/Users/ahmadgamal/job-preparation/coding-challenges/wc/tests/test.txt";

function readArgs(data: string) {
  for (let i = 2; i <= process.argv.length; i++) {
    if (process.argv[i] == "l") countLines(data);
    else if (process.argv[i] == "w") countWords(data);
    else if (process.argv[i] == "m") countChars(data);
    else if (process.argv[i] == "c") countBytes(data);
    else {
      countLines(data);
      countWords(data);
      countChars(data);
      countBytes(data);
    }
  }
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
  const result = data.split("\n");
  return result.length - 1;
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
const data = readFile(path);
console.log(countLines(data));
console.log(countWords(data));
console.log(countChars(data));
console.log(countBytes(data));
console.log(process.argv);
