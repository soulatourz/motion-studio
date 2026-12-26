# Map route

Makes a 1080×1920 MP4 (about 10 s): starts top-down over the start point, tilts into a 3D city, follows a blue dot along the route while the distance and time count up in the top card, then pulls back to show the whole route with a red pin at the end.

**The city is illustrative.** The buildings, parks and side streets are generated. The route line itself can follow the real route if you give coordinates (below) — its shape, length and turns are real; the blocks around it are not.

## Spec

```json
{ "from": "Brandenburg Gate", "to": "Checkpoint Charlie", "distance": "1.5 km", "time": "18 min", "mode": "walk",
  "route": [[52.51627, 13.37770], [52.51290, 13.37810], [52.51040, 13.38200], [52.50750, 13.39040]] }
```

| field | meaning |
|---|---|
| `from`, `to` | Names in the card and on the pins. |
| `distance`, `time` | Shown in the card and counted up while the dot moves ("1.5 km", "18 min", "2.3 mi"). |
| `mode` | `walk`, `run`, `bike`, `drive`, `transit`, `boat` (just the word after the time). |
| `route` | Optional `[[lat, lon], ...]` from start to end. |
| `stops` | Optional `[{"name": "Coffee", "at": 0.5}]` — a labelled stop at that fraction of the route. |
| `theme` | `"light"` (default) or `"dark"`. `colors` overrides (route, pin, building, park, street, ground, sky...). |
| `seed` | Changes the generated city. |
| `azimuth` | Camera direction in degrees (automatic: looking from start toward the end). |
| `followDistance` | How close the camera follows (default 950 m). |
| `shadows` | `false` renders faster. |
| `routeDuration`, `duration` | Optional timing. |

## Half-height version

Add `"layout": "half"` for a 1080×960 video instead of 1080×1920.

## Examples

- [`examples/map-route/berlin-walk-half.json`](../examples/map-route/berlin-walk-half.json)
- [`examples/map-route/berlin-walk.json`](../examples/map-route/berlin-walk.json)
- [`examples/map-route/procedural-drive.json`](../examples/map-route/procedural-drive.json)
