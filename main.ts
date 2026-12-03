import * as fs from "node:fs";
const joke = "My March yogurt in the breakroom fridge has outlasted two VPs.";
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", joke, "utf8");
