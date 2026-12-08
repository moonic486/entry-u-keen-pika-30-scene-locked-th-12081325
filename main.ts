// Scene-Locked: The Milo Animation Formula
// Writes one text (the production formula) to /output/entry.txt.
//
// The formula is composed from single-sourced lock blocks so the character and
// sound description cannot drift between scenes: the same LOCK string is pasted
// into every prompt by construction, not retyped per shot.
import { mkdirSync, writeFileSync } from "node:fs";

const LOCK =
  "MILO=slim orange tabby, 2 heads tall, amber eyes, cream muzzle/chest, " +
  "3 whiskers/side, left-ear notch, no collar, upright walk; " +
  "LANTERN=red paper, bamboo frame, 18cm, brass handle, orange glow.";

const SOUND =
  "rain loop -18 LUFS; lantern hum 220Hz -24dB; low strings; no drums.";

const TOOLS =
  "Midjourney v6.1 keyframes (--ar 16:9 --s 200 --seed 777 --cref milo.png); " +
  "Runway Gen-3 img2vid (10s 24fps m5, seed/scene); " +
  "Resolve 19 (1920x1080 24fps Rec.709); Reaper.";

const PROMPT =
  "[STYLE:painterly 2D wet night, #0B1D26+#E4572E][CHAR:LOCK][SCENE:n]" +
  "[ACTION][CAM][LIGHT:warm key][SOUND:LOCK][NEG:extra limbs, collar, size drift]";

const WORKFLOW =
  "milo.png 3-view -> keyframes -> animate -> QC vs milo.png -> conform -> mix.";

const SCENES = [
  "1 street: wide, rain, Milo hunched, neon puddles",
  "2 alley: medium, lantern reveal, red rim",
  "3 paw: close, paw lifts lantern, 3200K",
  "4 window: side, rain streaks, lantern reflection",
  "5 glow: close, lantern blooms, eyes match",
];

const FORMULA = [
  "MILO/RAIN LANTERN FORMULA",
  `LOCK (verbatim, all shots): "${LOCK}"`,
  `SOUND LOCK: "${SOUND}"`,
  `TOOLS: ${TOOLS}`,
  `PROMPT: ${PROMPT}`,
  `WORKFLOW: ${WORKFLOW}`,
  `SCENES: ${SCENES.join("; ")}.`,
  "QC: seed+LOCK",
].join("\n");

// Gate: /output/entry.txt must be UTF-8 text of 1..1000 characters.
if (FORMULA.length < 1 || FORMULA.length > 1000) {
  throw new Error(`formula is ${FORMULA.length} characters, gate allows 1..1000`);
}
for (const block of ["LOCK", "SOUND LOCK", "TOOLS", "SCENES", "milo.png"]) {
  if (!FORMULA.includes(block)) throw new Error(`formula is missing ${block}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
console.log(`entry.txt: ${FORMULA.length} characters`);
