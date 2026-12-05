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
  const trimmed = data.trim();
  if (trimmed == "") {
    return 0;
  }
  return trimmed.split(/\s+/).length;
}

const data = readFile(path);
console.log(count(data));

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
