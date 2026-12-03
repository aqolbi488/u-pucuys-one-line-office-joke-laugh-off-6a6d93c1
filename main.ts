import { mkdirSync, writeFileSync } from "node:fs";
// Revision: moved the reveal to the end of the line so the twist lands last (77 -> 70 chars).
const LINE = "My manager's cat presented the Q3 numbers at the 9am standup I muted.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
