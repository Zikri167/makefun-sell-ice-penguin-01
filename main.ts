import { mkdirSync, writeFileSync } from "node:fs";

const pitch =
  "Belly-slide in and propose with an ice pebble: if she says yes, it glitters as forever's first sparkle; if she says no, it melts before colony gossip starts — spares in flipper, zero evidence.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
