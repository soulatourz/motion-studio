# Cartoon

Makes a 1080×1920 MP4 in a hand-drawn style (cream paper, black ink lines that "boil" slightly, flat colours): animated stick figures with poses and faces, props from a library, speech/thought bubbles, labels, info cards, arrows, and custom diagrams that draw themselves on screen. Scenes can zoom into each other (e.g. into a thought bubble).

## Canvas and layout

1080 × 1920 units. The header takes the top ~300. Keep the action between y 400 and 1600. The floor line in the example is at y 1500. All times are **seconds from the start of the scene**.

## Spec

```json
{ "boil": true, "paper": "#fbf7ee",
  "scenes": [ { "duration": 5, "header": "Why does your\nstomach growl?", "headerStyle": "plain",
                "camera": [{"at": 0, "x": 540, "y": 980, "zoom": 1}, {"at": 5, "x": 560, "y": 960, "zoom": 1.08}],
                "transition": {"type": "zoom", "x": 790, "y": 930, "zoom": 6, "dur": 0.8},
                "elements": [ ... ] } ] }
```

Scene fields: `duration`, `header` (`\n` for line breaks), `subheader`, `headerStyle` (`"plain"` text on paper — default for the first scene — or `"band"`, a blue hand-drawn band — default after), `headerColor`, `headerSize`, `bg` (scene background colour), `camera` (keyframes of x, y, zoom — slow push-ins feel alive), `transition` to the next scene: `zoom` into a point (x, y, zoom, dur), `fade`, `slide` or `cut`.

### Elements

Every element has `type`, `x`, `y` (most are positioned by their bottom-centre or centre), and optional `at` (appear time), `out` (disappear time), `anim` (`pop`, `fade`, `rise`, `draw`, `none`), `animDur`, `scale`, `rotate`, `flip` (mirror), `wiggle` (shake, for shouting), `float` (gentle bob), and `keys` (keyframes, see figure).

| type | fields |
|---|---|
| `figure` | Stick figure; `x, y` = where its feet touch the floor. `scale` (1.4 ≈ 380 px tall), `pose`, `face`, `action`, `facing` (`right`/`left`), `hair` (`short`, `long`, `spiky`), `hairColor`, `holding` (any prop name, carried in the front hand), `talk: [[1.0, 2.5]]` (mouth moves in those intervals), `keys: [{"at": 1.3, "pose": "sitBelly", "face": "shock", "action": "none"}, {"at": 3, "x": 700, "dur": 1.5}]` — pose/face/action/facing switch at `at`; x, y, scale glide over `dur`. |
| `prop` | `name` from the prop list below, `scale`. Origin = bottom-centre. |
| `bubble` | `kind` (`speech`, `thought`, `shout`), `w`, `h`, `text`, `size`, `font` (`bold` or `hand`), `tail: [x, y]` (where it points), `fill`, `content` (elements inside, coordinates relative to the bubble centre). |
| `label` | Pill with text; `to: [x, y]` draws a leader line with a dot. `size` (46). |
| `card` | Info card with a hard shadow: `w`, `rows: [{"icon": "burger", "title": "Empty stomach = louder", "sub": "Food muffles the sound"}]`. `icon` is a prop name or an emoji. |
| `text` | `text`, `size`, `font` (`hand`, `bold`, `sans`), `color`, `align`. |
| `arrow` | `from: [x, y]`, `to: [x, y]`, `bend` (curve, 0.25), `color`, `width`. Draws itself. |
| `flow` | Dots moving along `path` (SVG path data) — bubbles, blood cells, money, cars. `count`, `r`, `color`, `speed`. |
| `svg` | Your own drawing: `svg` = SVG markup in canvas coordinates (or relative to `x, y` if you give them). With `"anim": "draw"` every stroke draws itself, then fills fade in. |
| `path` | One SVG path: `d`, `fill`, `stroke`, `width`. |
| `emoji` | `char`, `size` — when no prop fits. |
| `counter` | Number counting up: `value`, `prefix`, `suffix`, `size`, `countDur`. |

**Poses:** stand, sit, type, point, pointUp, wave, think, shock, cheer, shrug, hold, belly, sitBelly, facepalm, walk, run, jump, sad, lie.
**Faces:** neutral, happy, smile, sad, shock, worried (with a sweat drop), angry, think, laugh, wink, sleep, love.
**Actions** (looping motion on top of the pose): type, walk, run, wave, jump, shiver, talk via `talk`, none.
**Sitting:** with `sit`/`type`/`sitBelly` the hips are 58 × scale above `y`. Put a `chair` at scale ≈ 0.48 × figure scale at the same `y` (then the seat height matches), and the figure's x about 50 to the right of the chair (when facing right). A `desk` at scale 1 has its top at y − 190: put laptops and mugs there.

**Props** (hand-drawn, bottom-centre origin, about 200–400 units big at scale 1): desk, table, chair, laptop, mug, window, clock, plant, lamp, bed, door, phone, book, lightbulb, cloud, sun, tree, house, car, coin, money, heart, star, brain, apple, burger, dumbbell, magnifier, globe, bottle, battery, rocket, chart, floor, bricks (a brick floor strip, place at the floor y).

### Drawing your own diagrams (`svg` elements)

Match the house style so it looks like one drawing:
- Ink `#1d1d1f`, stroke-width 5–6 (thick outlines 8+), `stroke-linecap="round"`, `stroke-linejoin="round"`.
- Flat fills from this palette: pink `#f7a8c4`, dark pink `#e47fa3`, yellow `#ffd75e`, orange `#ffb36b`, green `#9fd89a`, blue `#8cc4ff`, light blue `#d7ebff`, grey `#d9d4c7`, red `#ff6b6b`, white `#ffffff`.
- Thick tubes (intestines, pipes, blood vessels, rivers): draw the same path twice — ink at width W+16, colour at width W. Reuse that path for a `flow`.
- Keep shapes simple and big; labels do the explaining.

## Tips

- One idea per scene; the header says it in ≤ 6 words.
- Give something new every ~0.7 s (a bubble, a label, a pose change) — that's what makes these reels watchable.
- Use a `zoom` transition into the thing you explain next (a thought bubble, an object on the desk).

## Half-height version

Add `"layout": "half"` for a 1080×960 video instead of 1080×1920.

## Examples

- [`examples/cartoon/stomach-growl-half.json`](../examples/cartoon/stomach-growl-half.json)
- [`examples/cartoon/stomach-growl.json`](../examples/cartoon/stomach-growl.json)
