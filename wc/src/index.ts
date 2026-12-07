import fs from "node:fs";

const path: string =
  "/Users/ahmadgamal/job-preparation/coding-challenges/wc/tests/test.txt";

function readFile(file: string): string {
  const data = fs.readFileSync(file, "utf-8");
  return data;
}

function count(data: string): number {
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
  if (char === " " || char === "\n" || char === "\r" || char === "\t") {
    return true;
  }
  return false;
}
const data = readFile(path);
console.log(count(data));
console.log(countWords(data));

// console.log(readFile(path));

// fs.readFile(path, "utf-8", (err, data) => {
//   if (err) {
//     console.log(err);
//     return;
//   }
//   console.log(data);
// });

// fs.stat(path, (err, stats) => {
//   if (err) {
//     console.log(err);
//     return;
//   }
//   console.log(stats.size);
// });
