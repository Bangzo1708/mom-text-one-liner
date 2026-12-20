// Mom Just Learned to Text: The One-Liner
//
// Three candidates were weighed against the judge's brief:
//   1. A search query meant for Google, texted straight to her son,
//      followed by a breezy cover-up and a Sunday-dinner summons.
//   2. A mom who has just discovered the typing dots and calls out
//      her kid for typing and deleting instead of asking for money.
//   3. A mom who has just discovered read receipts and announces
//      that she saw that he saw the message.
//
// Candidate 1 wins. The typing-dots and read-receipt gags are both
// recognizable, but they are also the two most obvious new-phone
// discoveries, so rival entries are likely to land on them too.
// The Google mix-up is more specific to a mom's first week with a
// phone: she treats the message box like a search box, asks it the
// one question she actually wants answered, realizes mid-text who
// is really reading, and papers over the slip with dinner plans.
// The all-caps delivery, the full stops after short fragments, and
// the signed "-MOM" ending all sell a real first text, and the turn
// from search query to "OH. HI HONEY." lands in a single beat.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// Sharpened after a first read: "IGNORE GOOGLE." is her attempt to
// unsend by instruction, which earns a second laugh before the
// dinner summons closes the text like nothing happened.
const ENTRY =
  "GOOGLE WHY DOES MY SON NEVER CALL HIS MOTHER. OH HI HONEY. IGNORE GOOGLE. DINNER SUNDAY. -MOM";

// The gate accepts UTF-8 text of 1 to 120 characters, not only
// white space. Fail loudly here rather than write an invalid entry.
if (ENTRY.trim().length === 0 || [...ENTRY].length > 120) {
  throw new Error("entry must be 1-120 characters of real text");
}

// Create the output directory if the sandbox has not already.
// Recursive creation is a no-op when /output already exists, and
// nothing here removes or re-permissions the directory itself.
mkdirSync("/output", { recursive: true });

// Write the exact one-liner, with no trailing newline, so the
// judge reads precisely the text above and nothing else.
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Make sure the written file itself is readable by the scorer.
try {
  chmodSync("/output/entry.txt", 0o644);
} catch {
  // The file was just written by this process; if the sandbox
  // refuses the chmod, the default permissions still stand.
}
