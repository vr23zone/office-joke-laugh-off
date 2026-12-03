import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "My manager called a 'quick 15-minute sync' — that was two promotions ago; I still haven't left, and now I report to the meeting.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
console.log(`Wrote entry (${joke.length} characters)`);
