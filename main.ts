import { mkdirSync, writeFileSync } from "node:fs";
const line = "I resolved to stop snoozing my alarm. This morning I snoozed it so professionally I dreamed I got up, showered, and made coffee.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
