# Simulation

Makes a 1080×1920 MP4 (20–25 s) with a hook title, a live counter, and a soundtrack made from the simulation itself (every bounce plays a note, every ring break rings a bell). Deterministic: the same spec always gives the same video; change `seed` for a different run.

## Types

| type | what happens | sound |
|---|---|---|
| `ring` | Balls bounce inside a spinning ring with a gap. Each ball that escapes becomes `split` new balls (default 2), up to `maxBalls`. | a note per bounce, a pop per escape |
| `layers` | One ball inside `rings` nested spinning rings; each time it escapes, that ring shatters. | notes, a bell + low boom per ring |
| `galton` | `balls` drop through a triangle of pegs and pile up into a bell curve, which is drawn at the end. Good for money/stats ideas: "why most results are average", "luck vs skill". | ticks on the pegs, a note per landing (pitch by bin) |
| `scale` | `items` side by side; the camera zooms out to each bigger one, with name and size labels. | whoosh + boom per new item |

## Spec fields

Common: `type`, `title` (hook, `\n` for the line break), `subtitle`, `duration` (s), `seed`, `endText` (big blue text in the last 2 s), `accent`, `handle` (e.g. "@yourname", small at the bottom), `counterText` (use `{n}`, e.g. `"{n} balls"`), `background`.

Notes for bounces: `scale` (`pentatonic` default, `major`, `minor`, `dreamy`), `root` (MIDI note, 60 = middle C), or `notes`: your own list of MIDI numbers played in order (an original melody — don't copy a copyrighted song's melody).

- `ring`: `radius` (400), `gap` (radians, 0.75), `spin` (rad/s, 1.1), `split` (2), `maxBalls` (220), `startBalls` (1), `ballSize` (16), `gravity` (1500), `grow` (e.g. 0.03 = the ball grows 3% each bounce), `trail` (10), `ballColor`, `ringColor`.
- `layers`: `rings` (12), `innerRadius` (120), `radius` (470), `gap` (0.42), `spin` (0.9).
- `galton`: `balls` (420), `rate` (26 per s), `rows` (14), `spacing` (58), `ballSize` (6), `curve` (false to hide), `curveLabel`, `curveColor`.
- `scale`: `items: [{ "name", "size" (any unit, same for all), "label" (shown under it), "color", "kind": "planet" | "star", "bands": true, "ring": true, "emoji": "🐜" (draws the emoji instead of a sphere) }]`, `perItem` (s per item, 2.4).

## Tips
- The title is the hook; make it a challenge or a question ("Can the ball escape all 12 rings?").
- End on the most chaotic moment or the final reveal.
- For a series, keep the spec and change only `seed` or one rule ("part 2: every escape = 3 balls").

## Half-height version

Add `"layout": "half"` for a 1080×960 video instead of 1080×1920.

## Examples

- [`examples/simulation/galton.json`](../examples/simulation/galton.json)
- [`examples/simulation/layers.json`](../examples/simulation/layers.json)
- [`examples/simulation/planets.json`](../examples/simulation/planets.json)
- [`examples/simulation/ring-split-half.json`](../examples/simulation/ring-split-half.json)
- [`examples/simulation/ring-split.json`](../examples/simulation/ring-split.json)
