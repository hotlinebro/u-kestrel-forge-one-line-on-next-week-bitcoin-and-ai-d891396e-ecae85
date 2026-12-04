// One Line on Next Week: Bitcoin and AI Agents
// Writes a single bold, funny prediction sentence to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Next week Bitcoin doubles in a day and the AI agents hired to trade it sell everything, buy it back higher, and call it a strategy.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
