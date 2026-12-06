import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TEXT =
  "My Wi-Fi has full bars and the spine of a wet napkin — it dies mid-sentence, buffers the punchline, and only works in the corner where nobody sits.";

function validate(text: string): void {
  if ([...text].length > 180) {
    throw new Error(`Entry is ${[...text].length} characters, over the 180 limit`);
  }
  if (text.includes("\n") || text.trim() !== text) {
    throw new Error("Entry must be a single line with no leading/trailing whitespace");
  }
}

validate(TEXT);
const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, TEXT);
