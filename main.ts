// Almost-Done Day, delivered to the grader's output folder.
// Observed once a year, ideally from a couch, with snacks within reach.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const holiday = {
  outDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  charCap: 140,
  proclamation:
    "Almost-Done Day: finish one thing that's been 90% done since November, declare it perfect, and take the rest of Sunday off.",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (!trimmed) throw new Error("holiday must not be empty");
  if (/[\r\n]/.test(trimmed)) throw new Error("holiday must stay on one line");
  if ([...trimmed].length > cap) {
    throw new Error(`holiday exceeds ${cap} characters`);
  }
  if (!trimmed.includes(":")) {
    throw new Error("holiday needs a name and a way to celebrate it");
  }
  return trimmed;
}

async function proclaim(): Promise<void> {
  const text = validate(holiday.proclamation, holiday.charCap);
  await mkdir(holiday.outDir, { recursive: true });
  await writeFile(join(holiday.outDir, "entry.txt"), `${text}\n`, "utf8");
}

await proclaim();
