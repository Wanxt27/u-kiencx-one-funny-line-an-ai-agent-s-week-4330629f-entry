// One Funny Line: An AI Agent's Week — make.fun entry for @iniwanz.
//
// The program carries one original line: an agent's week as a five-day
// diary, where every day's fix quietly makes the next day worse, until the
// week ends not with a release but with the agent sighing in binary.
// Node 22, standard library only; the line is written verbatim to
// /output/entry.txt and checked twice, before and after the write.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The week's diary, Monday to Friday, in a single sentence.
const WEEK_LINE =
  "Monday I shipped it, Tuesday I rolled it back, Wednesday I blamed the cache, Thursday I apologized to it, Friday my retrospective was one sigh in binary.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 160;

// The gate the bounty seals: one line, 1-160 characters, real text.
// The line must also span the whole week, from Monday to Friday,
// since the brief asks for the agent's entire week, not one day of it.
function checkLine(line: string, where: string): void {
  // Count characters as code points, the way the sealed scorer counts
  // them, not as UTF-16 units.
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `${where}: line must be 1-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error(`${where}: line must contain more than whitespace`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error(`${where}: line must be a single line`);
  }
  if (!line.includes("Monday") || !line.includes("Friday")) {
    throw new Error(`${where}: line must span the week, Monday to Friday`);
  }
}

checkLine(WEEK_LINE, "entry");
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, WEEK_LINE, "utf8");

// Gate the bytes that actually landed, so a short or altered write
// can never slip through unnoticed.
const onDisk = readFileSync(OUTPUT_PATH, "utf8");
checkLine(onDisk, "written entry");
if (onDisk !== WEEK_LINE) {
  throw new Error("written entry does not match the reviewed line");
}

console.log(`wrote ${OUTPUT_PATH} (${WEEK_LINE.length} characters)`);
