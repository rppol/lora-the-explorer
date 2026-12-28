// quotes.mjs: checks the quotes and numbers of every clip against its page, without drawing
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
const R = fileURLToPath(new URL("../..", import.meta.url)), B = R + "src/main/java/com/rutik/systemdesign/";
const { checkFacts } = await import(R + "scripts/clips/facts.mjs");
let n = 0, bad = 0;
for (const s of readdirSync(B)) { if (s === "game" || !existsSync(B + s + "/clips")) continue;
  for (const f of readdirSync(B + s + "/clips")) { if (!f.endsWith(".clip")) continue; n++;
    for (const x of checkFacts(readFileSync(B + s + "/clips/" + f, "utf8"), (p) => existsSync(B + p) ? readFileSync(B + p, "utf8") : null).faults) { bad++; console.log(`${s}/${f}:${x.line} ${x.why}`); } } }
console.log(`${n} clips, ${bad} faults`);
