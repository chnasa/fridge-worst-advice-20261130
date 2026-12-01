// Your Fridge's Worst Advice — make.fun bounty entry (program/v1).
// R3 (1 Des 2026): entry 53 karakter, suara kulkas orang pertama ("I kept"),
// satu item spesifik (pizza), durasi ekstrem (since Easter), twist di kata
// terakhir ("vintage"). Revisi dari 76 karakter setelah panel ronde 1:
// Groq + Cohere flag "it's fine" generik, Gemini flag intro boros karakter.
// The kit's RULES.txt defines the deliverable: the program writes one text
// to /output/entry.txt, and the judge compares entries two at a time.
// This program writes the entry text below, exactly as drafted, and nothing else.
// The entry is one line of bad advice from the fridge itself to its owner:
// it twists its own job — keeping food — into keeping week-old pizza since
// Easter and calling it vintage, and it means every word of it.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I kept your pizza since Easter. Eat it, it's vintage.";

// The grader mounts its output dir at /output and names it in
// MAKEFUN_OUTPUT_DIR (the harness's own pattern); default to /output outside it.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Carrier design: the grader may hand us a fresh output dir that does not
// exist yet, so create it first (recursive) — writeFileSync would fail on
// ENOENT otherwise. The entry text itself is never altered here.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, ENTRY, "utf8");
