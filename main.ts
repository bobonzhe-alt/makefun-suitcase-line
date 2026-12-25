import { mkdirSync, writeFileSync } from "node:fs";

const line = "You sat on me to zip three 'just in case' outfits, then left me by the door for a week with a damp swimsuit — I'm not luggage, I'm evidence.";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {}
console.log(line);
