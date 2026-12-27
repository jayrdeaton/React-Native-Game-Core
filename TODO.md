# TODO

## React Native 0.88 strict types

**Fixed 2026-12-27, not released yet.** The source type-checks under both the strict and the legacy types. Release it, then delete this section. What it was:

Deferred 2026-10-16 so the focus games could ship on Expo SDK 58 the same day: `@infinitetoken/tsconfig` 0.6 resolves React Native 0.88's legacy (pre-strict) types, and React Native removes those after 0.88. Apps type-check this package's source, and under the strict types it fails in 1 place (measured from an SDK 58 app with `customConditions: ["react-native"]` only): `src/FakeLandscapeView.tsx:86` (TS2345). Mostly ref and event types moving to the strict instance types. Fix and release before the fleet moves past SDK 58 (see TSConfig's TODO.md).

## Code review of the apps (2026-12-24)

From the 2026-12-24 review of the eleven released apps: this is the share of it that lands in this package. Each app's TODO.md has its own half under "Code review (2026-12-24)". Found by reading the apps' code and checked against this repo's `src` the same day. Nothing was run on a device.

- **`clamp`.** Exported here, and four apps on the `@tastic` packages define their own anyway: AlphaTastic, AtlasTastic, DuelTastic (2 files) and Swirlio (2 files). Nothing to change here.
- **`mulberry32`.** No `@tastic` package exports one, so it is written out again and again: PuckTastic (`src/testUtils/mulberry32.ts`), HexFleet (`src/components/seededRandom.ts` and `scripts/build-sounds.mjs`), CardTastic-Engine (`src/engine/rng.ts`), this package's own test (`src/__tests__/fixedStepAccumulator.test.ts`), and four games not yet released (Minesweeper, OttosOrchard, SolSeed and TiltTastic). One export here would replace them.
