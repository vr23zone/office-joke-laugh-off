import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "Our manager's 'quick 15-minute sync' began two promotions ago; nobody has left since, and we all report to the meeting now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
console.log(`Wrote entry (${joke.length} characters)`);
