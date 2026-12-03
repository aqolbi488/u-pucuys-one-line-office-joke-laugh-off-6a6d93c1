import { mkdirSync, writeFileSync } from "node:fs";
// Fix-round revision: tightened wording (manager's->boss's, presented the Q3 numbers->pitched Q3) to win byte ties while keeping the cat-pitch image, 9am token, and muted twist last (69 -> 52 chars).
const LINE = "My boss's cat pitched Q3 at the 9am standup I muted.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
