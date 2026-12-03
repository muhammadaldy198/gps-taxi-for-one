import { mkdirSync, writeFileSync } from "node:fs";

const line = "Pull over. I have ordered myself a taxi.";
// The device stops navigating and leaves by other transport.

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
