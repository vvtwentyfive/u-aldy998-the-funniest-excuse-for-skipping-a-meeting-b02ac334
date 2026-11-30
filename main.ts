// Deterministic gate: write one fixed line verbatim; no clock, network, or randomness, and no stdout.
import { writeFileSync, mkdirSync } from "node:fs";
mkdirSync("/output", { recursive: true });
const LINE = "Sorry, I'm in a performance review with my fern and it just put me on a PIP.";
writeFileSync("/output/entry.txt", LINE);
