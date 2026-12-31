# TODO

## Code review of the apps (2026-12-24)

From the 2026-12-24 review of the eleven released apps: this is the share of it that lands in this package. Each app's TODO.md has its own half under "Code review (2026-12-24)". Found by reading the apps' code and checked against this repo's `src` the same day. Nothing was run on a device.

- **`clamp`.** Exported here, and four apps on the `@tastic` packages define their own anyway: AlphaTastic, AtlasTastic, DuelTastic (2 files) and Swirlio (2 files). Nothing to change here.
- **`mulberry32`.** No `@tastic` package exports one, so it is written out again and again: PuckTastic (`src/testUtils/mulberry32.ts`), HexFleet (`src/components/seededRandom.ts` and `scripts/build-sounds.mjs`), CardTastic-Engine (`src/engine/rng.ts`), this package's own test (`src/__tests__/fixedStepAccumulator.test.ts`), and four games not yet released (Minesweeper, OttosOrchard, SolSeed and TiltTastic). One export here would replace them.
