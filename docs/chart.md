# Chart

Makes a 1080×1920 MP4 (default about 7 s): big title, a card with a counting total, bars (or a line) growing one by one, a tooltip on the highlighted value, then a slow camera push-in.

## Spec fields

| field | meaning |
|---|---|
| `title` | Big headline. Use `\n` to choose the line break ("Coffee sold\nthis week"). Max 2 lines. |
| `subtitle` | One grey line under the title. |
| `label` | Small caps label above the total, e.g. `"TOTAL CUPS"`, `"REVENUE"`. |
| `total` | Number shown big. Leave it out to use the sum of the bars. |
| `chip`, `chipSub` | Date pill top-right of the card and the small grey line under it. |
| `type` | `"bar"` (default) or `"line"`. |
| `bars` | `[{ "label": "Mon", "value": 150000, "note": "Mon, 7 Dec" }]`. `note` is the tooltip's second line. (`points` works as a synonym.) |
| `highlight` | `"max"` (default), `"last"`, a bar index, a bar label, or `"none"`. |
| `tooltip`, `zoom` | Set `false` to switch off the callout or the final push-in. |
| `format` | Bar values: `"compact"` (243K, default), `"grouped"` (243,000), `"decimal"`, `"percent"`. `totalFormat` does the same for the total. |
| `prefix`, `suffix` | e.g. `"€"` or `"%"`. |
| `theme` | `"midnight"` (purple/pink, default), `"light"`, `"ocean"`, `"money"` (green). `colors` overrides single colours (keys: bg0, bg1, text, sub, bar0, bar1, hi0, hi1, ...). |
| `duration`, `fps` | Optional. Duration is worked out from the number of bars. |

## Tips

- Keep the title short and punchy: it is the hook. 2 lines, 2–3 words each, is ideal.
- For money, use `"prefix": "€"` and `"format": "compact"` → €12.4K.
- The bottom ~300 px stays empty on purpose: social apps put their own text there.

## Half-height version

Add `"layout": "half"` for a 1080×960 video instead of 1080×1920.

## Examples

- [`examples/chart/coffee-half.json`](../examples/chart/coffee-half.json)
- [`examples/chart/coffee.json`](../examples/chart/coffee.json)
