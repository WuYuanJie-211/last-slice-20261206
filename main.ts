import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const line =
  "Nobody took me, so I've been room temperature since 8:17 p.m., fused to the wax paper, outliving the plastic forks.";

if (line.length > 140) {
  throw new Error(`line is ${line.length} characters, over the 140 cap`);
}

mkdirSync("/output", { recursive: true });
const entryPath = "/output/entry.txt";
writeFileSync(entryPath, line, "utf8");
chmodSync(entryPath, 0o644);
