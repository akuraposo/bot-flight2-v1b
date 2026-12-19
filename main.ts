// Aurora Mail Run — hand-in program for make.fun best-flight-game-20261219-1200.
//
// Copies the static game and its screenshots into the output directory
// (MAKEFUN_OUTPUT_DIR outside the grader, /output inside it) and writes
// dossier.json via the kit's buildDossier, under the competition caps.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Competition caps for this bounty (see kit RULES / competition.yaml).
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
} as const;

function requireDir(path: string, label: string): void {
  if (!existsSync(path)) {
    throw new Error(`Aurora Mail Run: missing ${label} at ${path}`);
  }
}

function main(): void {
  const nodeMajor = Number(process.versions.node.split(".")[0]);
  if (nodeMajor < 22) {
    throw new Error(`Aurora Mail Run: Node 22+ required, running ${process.versions.node}`);
  }
  const gameDir = join(repoRoot, "game");
  const shotsDir = join(repoRoot, "screenshots");
  requireDir(gameDir, "game/ directory");
  requireDir(join(gameDir, "index.html"), "game/index.html");
  requireDir(shotsDir, "screenshots/ directory");

  mkdirSync(outputDir, { recursive: true });
  cpSync(gameDir, join(outputDir, "game"), { recursive: true });
  cpSync(shotsDir, join(outputDir, "screenshots"), { recursive: true });

  let dossier: Uint8Array;
  try {
    dossier = buildDossier(outputDir, CAPS);
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`dossier refused (${err.limit ?? "no limit"}): ${err.message}`);
    }
    throw err;
  }
  writeFileSync(join(outputDir, "dossier.json"), dossier);
  console.log(
    `Aurora Mail Run: game + screenshots copied to ${outputDir}, ` +
      `dossier.json written (${dossier.byteLength} bytes).`,
  );
}

main();
