# Big number

Makes a 1080×1920 MP4 in a clean white style: a headline ("Walk around Earth"), "it takes about", a giant number rolling up like an odometer, a unit ("million steps"), a wireframe globe (or emoji/circle) with a ring of dots that fills in step with the counter, a legend ("● = 1 million steps") and a black progress pill counting a second value (km). Several "beats" can follow each other in one video.

## Spec

```json
{
  "theme": "paper",
  "beatDuration": 5.6,
  "beats": [ { "title": "Walk around Earth", "kicker": "it takes about", "value": 50, "unit": "million steps",
               "visual": "globe", "dots": 50, "legend": "= 1 million steps",
               "bar": { "value": 40075, "max": 40075, "start": "0 km", "end": "40,075 km", "suffix": " km" } } ]
}
```

Beat fields:

| field | meaning |
|---|---|
| `title`, `kicker`, `unit` | Headline, small grey line, line under the number. |
| `value` | The big number. Integers roll like an odometer. Use `decimals` for 2.5 etc. `prefix`/`suffix` ($, %) switch to a plain counter. |
| `visual` | `"globe"` (rotating wireframe sphere), `"circle"` (thin ring) or `"none"`. With `circle`, add `emoji` (e.g. "🌕", "❤️", "🐜") or `centerText`. |
| `dots` | Number of dots in the ring (max 64). Pick a number that matches a legend unit: 50 dots for 50 million → "= 1 million steps". |
| `legend` | Text after the black dot. |
| `bar` | The pill: `value` it counts to, `max` of the track, `start`/`end` labels, `prefix`/`suffix`, `format` ("grouped" default). Leave out for no pill. |
| `source` | Small grey line at the bottom. |
| `numberSize` | Override the size of the big number (auto: 330 for 1–2 digits, 250 for 3–4, 190 for more). |

Top level: `theme` `"paper"` (white, default), `"ink"` (black), `"sand"` (warm); `colors` overrides; `beatDuration` (default 5.6 s); `duration`; `fps`.

## Tips

- One idea per beat. Two or three beats make a nice "escalation" (around Earth → to the Moon → to the Sun).
- The counter and the dot ring are always in sync, so make `dots` and `legend` agree with `value`.

## Half-height version

Add `"layout": "half"` for a 1080×960 video instead of 1080×1920.

## Examples

- [`examples/big-number/walk-half.json`](../examples/big-number/walk-half.json)
- [`examples/big-number/walk.json`](../examples/big-number/walk.json)
