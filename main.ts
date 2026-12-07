import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: the plant's survival record.
const setup = "Survival review: 214 days on 11 waterings, sunlight rationed like office snacks, ";
// Turn: the owner's misplaced confidence.
const turn = "and he still calls me low-maintenance — ";
// Kicker: the plant corrects the record.
const kicker = "I am not low-maintenance, I am low-expectations with leaves.";
const entry = setup + turn + kicker;

if (entry.length === 0) throw new Error("Entry must not be empty");
if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) throw new Error("Entry must be a single line");
if (Array.from(entry).length > 199) throw new Error("Entry exceeds 199 characters");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
