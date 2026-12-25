// The Resolution I Already Broke — one funny line.
// Writes the broken-resolution confession to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "I resolved to stop snoozing my alarm. This morning I snoozed it so professionally I dreamed I got up, showered, and made coffee.";
if (line.length > 160) throw new Error("line too long: " + line.length);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
