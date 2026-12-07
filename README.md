# Node-budgeted two-phase Rubik's Cube solver

An entry for make.fun's `rubiks-cube-solver-01` bounty. It solves each of the
ten practice cubes with a deterministic node-budgeted two-phase search and
writes the shortest move sequence it finds.

## Difference from the house baseline

The house baseline calls `solve(cube, { maxLength: 22, first: true })`, taking
the first solution at up to 22 moves. This entry calls the same solver with
`first: false` and a fixed node budget, so the search continues for shorter
solutions. Work is bounded by counted nodes, never by the clock, so repeated
executions produce byte-identical output.

On the practice set (10 cubes scored out of 1,000,000):

| Entry | Score |
| --- | --- |
| House two-phase 1.0.0 baseline | 585,405 |
| **This entry** | **632,291** |

## Provenance

The two-phase algorithm, move tables and cube algebra (`cube.mjs`,
`twophase.mjs`) are the MIT-licensed cubejs port shipped in the kit as the house
baseline, with full notices in `LICENSE` and `NOTICE`. The entry's own code is
the driver in `main.ts`: node-budget scheduling, shortest-solution selection,
and the per-instance output loop.

## Run

```sh
MAKEFUN_INPUT_DIR=/path/to/input MAKEFUN_OUTPUT_DIR=/path/to/output node main.ts
```

Each `/input/<id>/cube.txt` yields `/output/<id>/solution.txt`.
