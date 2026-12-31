# TODO

## Hand the general hooks to `@rific/core`, and the tilt code to `@tastic/input` (Jay, 2026-12-30: yes)

`@rific/dialogs`' Settings needs `useIsTouchPrimaryDevice` for its Keep Awake row, and a `@rific` package can't depend on this one. So it moves to `@rific/core` (its TODO.md has the plan), with its web half and tests, and is deleted here once that's released. 15 files use it: DuelTastic, FreeRide, HexFleet, KeyTastic, Swirlio, TiltTastic, hud and the shell. Land the uncommitted Mac work on it first.

- **`useSettledLayout` and `useSettledWindowDimensions` go with it.** Users: HexFleet (6 files), Asteroids (2), DuelTastic, Ember-Vein, Minesweeper and PuckTastic (1 each).
- **`./interface-orientation`** (`edgeDip`, `tiltToScreenAxes`, `trackInterfaceOrientation`) goes to `@tastic/input` (its TODO.md), and the entry is deleted here. Users: PuckTastic (2 files), Swirlio and TiltTastic (1 each).
- **README and npm description:** "anything genuinely domain-agnostic lives here" is how general hooks ended up in a games package. Say instead that this is what games share, and that anything an app that isn't a game would want goes in `@rific/core`. Drop "Required foundation" too (8 of the other 15 `@tastic` packages depend on this one). Suggested description: "What @tastic game packages share: Vec2 and vector math, clamp, a dt-clamped game-loop hook, and orientation state".

## Delete the drawn rotation, and hand one hook to the shell (Jay, 2026-12-30: yes)

From the 2026-12-30 audit of the `@rific` and `@tastic` packages.

- **Delete `FakeLandscapeView`, `rotateDimensions` and `toRotationStyle`**, with their tests and the README's parts on them. Jay: they're "from when I was hand doing rotation logic", and nothing uses them. `rotateInsets` and the `ViewRotation` type stay (PuckTastic uses `rotateInsets`). `@tastic/split-screen`'s README and comments still name them, so fix those with its next release.
- **Move `useThemedRootBackground` to `@tastic/shell`**, its only user, with its test and `expo-system-ui` mock. The shell's TODO.md has its half. Release the shell's first, then delete it here with the `expo-system-ui` peer.

## Code review of the apps (2026-12-24)

From the 2026-12-24 review of the eleven released apps: this is the share of it that lands in this package. Each app's TODO.md has its own half under "Code review (2026-12-24)". Found by reading the apps' code and checked against this repo's `src` the same day. Nothing was run on a device.

- **`clamp`.** Exported here, and four apps on the `@tastic` packages define their own anyway: AlphaTastic, AtlasTastic, DuelTastic (2 files) and Swirlio (2 files). Nothing to change here.
- **`mulberry32`.** No `@tastic` package exports one, so it is written out again and again: PuckTastic (`src/testUtils/mulberry32.ts`), HexFleet (`src/components/seededRandom.ts` and `scripts/build-sounds.mjs`), CardTastic-Engine (`src/engine/rng.ts`), this package's own test (`src/__tests__/fixedStepAccumulator.test.ts`), and four games not yet released (Minesweeper, OttosOrchard, SolSeed and TiltTastic). One export here would replace them.
