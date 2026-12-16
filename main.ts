// The Funniest One-Line Excuse Your Bed Gave for Not Letting You Get Up —
// the blanket as a spokesperson holding a press conference and refusing questions.
// Triple repetition builds the joke; no "five more minutes" / gravity / pillow cliché.
// Gate check: 110 characters, under the 280 cap; one line, bed's own voice.
import * as fs from "node:fs";

const LINE =
  "You can get up when the blanket lets go. The blanket has not let go. The blanket will not be taking questions.";
if (LINE.length < 1 || LINE.length > 280) throw new Error("entry must be 1-280 chars");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE, "utf8");
