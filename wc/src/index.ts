import fs from "fs";

const path: string =
  "/Users/ahmadgamal/job-preparation/coding-challenges/wc/tests/test.txt";

fs.readFile(path, "utf-8", (err, data) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log(data);
});
