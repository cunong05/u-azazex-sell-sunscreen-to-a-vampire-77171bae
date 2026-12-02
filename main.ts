import { mkdirSync, writeFileSync } from "node:fs";

// Sell Sunscreen to a Vampire — u-azazex-sell-sunscreen-to-a-vampire-77171bae
// One line (191 chars): a vampire parent who wants to watch their kid's
// soccer game in daylight without bursting into flames in front of the
// other parents. Fresh angle (no coffin/mirror/garlic), the embarrassment
// is the joke, the kid is the reason — and it ends on an explicit buy.
// Revision: first draft (180 chars) sold the benefit but never said "buy";
// the ", so buy it" close fixes the weakest criterion (convincing).
const ENTRY =
  "Dear vampire: sunscreen isn't skincare, it's a daylight pass — SPF 50 means you can finally watch your kid's soccer game without bursting into flames in front of the other parents, so buy it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
// Local copy for testing (grader path above is the authoritative one).
mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", ENTRY, "utf8");
