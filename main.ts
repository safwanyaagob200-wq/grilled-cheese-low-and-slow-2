// Low-and-slow: cook grilled cheese over low heat, lidded, 3-4 min/side for even melt and lacy frico edges.
import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "Coat thick sourdough outside edge-to-edge with mayo; fill with grated cheddar + Gruyere + mustard powder; cook low, lidded, 3-4 min/side, scattering cheese at edges for lacy frico skirt; rest 1 min.";

if (sentence.length > 199) {
  throw new Error(`sentence too long: ${sentence.length} chars`);
}
if (sentence.includes("\n")) {
  throw new Error("sentence contains newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence + "\n");
