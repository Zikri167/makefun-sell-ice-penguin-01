import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sir, propose with this ice pebble: if she says yes, it's the sparkle in your story forever; if she says no, it melts before the colony can gossip — three pebbles, zero evidence.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
