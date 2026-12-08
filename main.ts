import { mkdirSync, writeFileSync } from "node:fs";

const data2 =
  "I renamed every variable to data2 because distinct names were implying distinct purposes, and after analysis I determined that all of them were simply data, but improved, which is what the 2 certifies.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", data2 + "\n", "utf8");
console.log(data2);
