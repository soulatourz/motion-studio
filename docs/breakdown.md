# Breakdown

Makes a 1080×1920 MP4 (about 8 s) rendered in real 3D (three.js): the object spins in assembled, then flies apart into a vertical stack, and a label with a leader line appears next to each part (bold name + small mono caption). Dark studio look by default.

## Spec

```json
{ "title": "Inside a\ncar key", "theme": "dark",
  "parts": [ { "name": "Coin battery", "note": "CR2032, 3 V", "shape": "coin", "size": [0.72, 0.1], "text": "CR2032\n3V", "material": "metal" } ] }
```

Top level: `title` (`\n` for the line break), `theme` (`"dark"`, `"light"`, `"blueprint"`), optional `yaw` (degrees, default -28), `elevation` (camera angle, default 42), `gap` (space between parts, automatic), `duration`.

Every part: `name`, `note`, `shape`, `size`, `material`, optional `color` (hex), `rotation` ([x,y,z] degrees), `offset` ([x, z] small sideways shift in the stack), `led` (`{"x":0.4,"z":0,"color":"#ff3b30"}` a glowing LED on top, x/z as fractions of the part).

### Shapes

| shape | size | extras |
|---|---|---|
| `slab` (default) | [w, h, d] | `radius`, `holes` |
| `shell` | [w, h, d] — a rounded case half | `radius`, `holeRow: 3` (row of button holes), `holes: [{x,z,w,d}]` or `[{x,z,r}]` (fractions of the part), `recess: 0.3` (dark round dip, e.g. battery seat) |
| `keypad` | [w, h, d] | `buttons: 3`, `icons: ["car","unlock","lock"]` — icons: lock, unlock, car, power, plus, minus, play, dot, light, or any short text like "A" |
| `board` | [w, h, d] — circuit board with traces | `chips: 3`, `boardText` |
| `coin` / `disc` | [diameter, thickness] | `text` printed on top ("CR2032\n3V") |
| `capsule` | [diameter, length] — lies sideways | `inner: "coil"` (default) or `"none"` |
| `blade` | [length, thickness, width] — key blade with teeth | |
| `screen` | [w, h, d] — glowing display | `screen: ["#3b6cff","#b04dff"]` gradient, `text` |
| `lens` | [diameter, height] — camera lens | |
| `cylinder` | [diameter, height] | `bottomScale` |
| `cone`, `sphere` | [diameter, height] / [diameter] | |
| `ring` / `torus` | [diameter, tube thickness] | |
| `spring` | [diameter, length] | `turns`, `wire`, `horizontal: false` to stand it up |
| `group` | [w, h, d] (used for labels/spacing) | `children: [ {shape, size, material, offset:[x,y,z]} ]` — build anything from several pieces |

### Materials

`plastic` (default, satin), `glossy`, `matte`, `rubber`, `metal`, `steel`, `chrome`, `aluminum`, `gold`, `copper`, `brass`, `pcb` (green board), `glass` (clear), `frosted`, `ceramic`, `fabric`, `wood`, `foam`, `glow` (emissive; `color` sets the glow).

## Tips

- Order parts exactly as they sit, top to bottom; the stack keeps that order.
- Flat, big parts (screens, shells) get more space automatically; set `gap` by hand only if parts still overlap.
- Keep names short (max ~18 characters) so the label column fits next to the stack.

## Half-height version

Add `"layout": "half"` for a 1080×960 video instead of 1080×1920.

## Examples

- [`examples/breakdown/car-key-half.json`](../examples/breakdown/car-key-half.json)
- [`examples/breakdown/car-key.json`](../examples/breakdown/car-key.json)
- [`examples/breakdown/smartphone.json`](../examples/breakdown/smartphone.json)
