// Entry: a confession about a resolution broken almost immediately.
// The goal was simple: stop snoozing the morning alarm.
// Instead, the snooze was performed with expert-level professionalism.
// The dream that followed felt like a complete morning routine.
// Getting up, showering, and making coffee all happened asleep.
// Output is a single line, checked to stay within 160 characters.
// The Resolution I Already Broke — one funny line.
// Writes the broken-resolution confession to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "I resolved to stop snoozing my alarm. This morning I snoozed it so professionally I dreamed I got up, showered, and made coffee.";
if (line.length > 160) throw new Error("line too long: " + line.length);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
