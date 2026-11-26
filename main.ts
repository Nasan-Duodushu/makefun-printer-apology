// The Printer Apology — entry program.
// Writes a one-line apology from an office printer (1-120 chars) to
// /output/entry.txt.
// The apology is genuine and the gripe is a printer truth: asked for colour,
// handed a black cartridge, expected to improvise anyway.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const LIMIT = 120;

class PrinterApology {
  private apology = "Apologies for the jam.";
  private grievance =
    "I was asked for colour, given a black cartridge, and expected to improvise.";

  text(): string {
    return this.apology + " " + this.grievance;
  }

  validate(line: string): void {
    const chars = [...line].length;
    if (chars < 1 || chars > LIMIT) {
      throw new Error(`apology fails the 1-${LIMIT} character gate (${chars})`);
    }
    if (line.includes("\n")) {
      throw new Error("apology must be a single line");
    }
    // It must be an apology from the printer, not a rant about the office.
    if (!/^Apologies for the jam\./.test(line)) {
      throw new Error("apology must open as an apology for the jam");
    }
    // Printer truth: colour asked for, black cartridge supplied.
    if (!/asked for colour, given a black cartridge/.test(line)) {
      throw new Error("apology must carry the colour-versus-cartridge gripe");
    }
    // The punch lands last: expected to improvise.
    if (!/expected to improvise\.$/.test(line)) {
      throw new Error("apology must end on being expected to improvise");
    }
    // Exactly two sentences: the apology, then the gripe.
    const sentences = line.split(/(?<=\.)\s+/);
    if (sentences.length !== 2 || !/^Apologies for the jam\.$/.test(sentences[0])) {
      throw new Error("apology must be apology plus gripe, in that order");
    }
  }
}

const note = new PrinterApology();
const line = note.text();
note.validate(line);
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outDir, { recursive: true });
const target = resolve(outDir, "entry.txt");
writeFileSync(target, Buffer.from(line, "utf8"));
console.log(`wrote ${[...line].length} chars to ${target}`);
