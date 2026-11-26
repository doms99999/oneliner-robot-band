import { writeFileSync, mkdirSync } from "node:fs";

// Name the Robot Band
// u-motasimfuad-name-the-robot-band-1ffc6a74
// One line, 128 characters, inside the 200-character gate.
// The band is a robot vacuum and its dust bunnies; the hit song is
// the universal Roomba experience — getting stuck under the sofa.
// The second laugh lands on the last words: it spent 12 weeks at
// number one mostly because it couldn't get out. Band's job and
// song's subject belong together; nothing is explained.
const entry =
  "Roomba and the Dust Bunnies — their hit 'Stuck Under the Sofa' spent 12 weeks at number one, mostly because it couldn't get out.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry is ${entry.length} characters, must be 1-200`);
}
if (entry.trim() !== entry || entry.split("\n").length !== 1) {
  throw new Error("entry must be exactly one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
