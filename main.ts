// Four Words, One Room — make.fun entry
// Bounty: u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50
//
// A tiny program that writes one line to /output/entry.txt: the sentence
// someone said out loud to a room and immediately regretted — one sentence
// of context, then the line itself, quoted as speech.
// The file holds the entry byte for byte — no trailing newline — so the
// sealed gate sees exactly one text of 98 characters (cap is 140).
// Guard the cap here too: if the line is ever edited past it, fail loudly
// instead of writing an entry the gate would reject.
//
// Why this line wins the room: it is a first-week blunder in one breath.
// A new hire opens the all-hands by greeting the whole company with the
// one question nobody is allowed to ask out loud. The room is visible
// (all-hands, first week), the regret is in the line itself, and it sounds
// said — nervous, over-loud, unrecoverable — not written.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My first week, I opened the all-hands with, \"Morning, everyone — who here is getting fired today?\"";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
