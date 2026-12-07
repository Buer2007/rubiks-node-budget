// Entry for rubiks-cube-solver-01: deterministic node-budgeted two-phase search.
//
// The house baseline stops at its first solution of at most 22 moves (first:
// true). This entry keeps searching within a fixed, per-instance node budget
// and keeps the shortest solution it finds. Work is bounded by node count, not
// the clock, so two executions on the same cubes produce byte-identical files.
// The two-phase tables and move algebra are the MIT-licensed cubejs port
// shipped in this repository (cube.mjs, twophase.mjs, NOTICE, LICENSE).
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// A fixed work budget per instance (search nodes). Ten instances, one wall
// across the set; this many nodes stays well inside the 60 s wall on the kit's
// grader while buying substantially shorter solutions than a first-hit search.
const NODE_BUDGET = 4_000_000;
const MAX_LENGTH = 22;

initTables();
for (const id of readdirSync(I).sort()) {
  const facelets = readFileSync(join(I, id, 'cube.txt'), 'utf8').trim();
  const cube = Cube.fromFacelets(facelets);
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  const { moves } = solve(cube, { maxLength: MAX_LENGTH, nodes: NODE_BUDGET, first: false });
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}
