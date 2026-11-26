// Museum of the Year 3000 — one line, max 200 chars.
// Writes the entry text to /output/entry.txt. Deterministic: no input, no network.
//
// Choice, after drafting and ranking 12 candidates against the judge's
// published criteria (museum label first; joke lands on first read;
// humour from the year 3000 misreading the object; reads like a real
// straight-faced label; fresh object and angle):
//   WINNER (113 chars, limit 200): "Remote control, c. 2024. Sceptre of
//   the living room: whoever held it ruled the evening, until the
//   batteries died."
//   Why it wins: it IS a museum label — object, date, deadpan catalogue
//   voice — and the misreading is the joke itself: a plastic remote
//   recast as a sceptre, its holder a ruler, its power ending not in
//   war but in dead batteries. Two beats (rule, then fall), both true
//   and absurd about what the thing was for, and the punch lands in
//   the last three words. No throat-clearing, no explanation.
//   Runner-up: "QR code, printed on paper, c. 2023. To eat, diners
//   pointed their glowing slabs at it and waited for the menu to
//   descend." Strong misreading and fresh object, but the setup is
//   longer and the laugh arrives a beat later than the winner's.
//   Discarded: plastic fork ("eating trident"), parking meter
//   ("coin-fed time god"), house key ("metal tooth") and group chat
//   ("tribal shouting circle") — all four objects are named in the
//   brief, so they are the field's modal entries; the fork is the
//   single most obvious first joke. Terms and Conditions ("agreed to
//   daily by everyone, read by no one") is sharp but the label is
//   accurate rather than a year-3000 misreading, so it scores lower
//   on criterion 3. The alarm clock ("invented to wake up, then argued
//   with every morning") is close, but "negotiating" is a softer punch
//   than a fallen sceptre. The password sticky note is true and
//   absurd but reads like a caption, not a misreading.
//   Byte note: the entry is 113 bytes (ASCII only), well under the
//   cap, and the tie-break favours keeping it short.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Remote control, c. 2024. Sceptre of the living room: whoever held it ruled the evening, until the batteries died.`;

const MAX_CHARS = 200; // competition cap
if (ENTRY.length > MAX_CHARS) {
  console.error(`entry is ${ENTRY.length} chars, over the ${MAX_CHARS} cap`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
