# Motion Studio

Write a small text file, get an animated video. Charts, cartoons, 3D product breakdowns, map routes, big numbers and simulations with sound, all drawn by code. No video editor, no paid service, no AI at run time.

![The six kinds of video: a chart, a cartoon, a big number, a 3D breakdown, a map route and a simulation](docs/images/overview.jpg)

| Cartoon | Simulation |
|---|---|
| ![A cartoon explaining why a stomach growls](docs/images/cartoon.gif) | ![Balls multiplying as they escape a spinning ring](docs/images/simulation.gif) |

## Try it

You need [Node.js](https://nodejs.org) 18 or newer and [ffmpeg](https://ffmpeg.org).

```bash
npm install
npx playwright install chromium
node studio.mjs chart examples/chart/coffee.json coffee.mp4
```

This is all it takes to describe a video:

```json
{
  "title": "Coffee sold\nthis week",
  "label": "TOTAL CUPS",
  "bars": [
    { "label": "Mon", "value": 182 },
    { "label": "Tue", "value": 164 },
    { "label": "Wed", "value": 205 }
  ]
}
```

To check a few moments before making the whole video:

```bash
node studio.mjs chart examples/chart/coffee.json --stills 1,3,5
```

## The six kinds

| Kind | What it makes | Guide |
|---|---|---|
| `chart` | Bars or a line that grow while the total counts up | [docs/chart.md](docs/chart.md) |
| `cartoon` | Hand-drawn stick figures, props, speech bubbles and diagrams | [docs/cartoon.md](docs/cartoon.md) |
| `big-number` | One big number rolling up, with a globe and a progress bar | [docs/big-number.md](docs/big-number.md) |
| `breakdown` | A 3D object that comes apart, with a label on every part | [docs/breakdown.md](docs/breakdown.md) |
| `map-route` | A route drawn through a 3D city (the buildings are invented, the route can be real) | [docs/map-route.md](docs/map-route.md) |
| `simulation` | Bouncing balls, bell curves and size comparisons that make their own sound | [docs/simulation.md](docs/simulation.md) |

Videos are 1080×1920 (phone size). Add `"layout": "half"` for 1080×960.

## How it works

```
your file (JSON)  →  a web page draws second 0.00, 0.03, 0.07 ...  →  ffmpeg joins the pictures  →  MP4
```

1. `studio.mjs` checks your file and picks the template.
2. `engine/render.cjs` opens the template in a hidden Chrome and asks it to draw one exact moment at a time. Nothing is recorded live, so a slow computer gives the same smooth video, only later.
3. Each picture goes straight to ffmpeg. The simulations also send a list of sounds (bounce, pop, bell), which the engine turns into a soundtrack.

To add your own kind, put a page in `templates/` that has:

```js
window.sceneReady            // a promise that gives { duration: seconds }
window.renderFrame(seconds)  // draws that moment
window.getAudioEvents()      // optional: the sounds to play
```

## Tests

```bash
npm test
```

This opens every example in the browser and checks the picture, its size and that the page has no errors. It also makes two short videos and checks their length and sound.

## About this project

This is the general part of a larger private video tool by Mikele Soula, built with the help of Claude (Anthropic's AI assistant).

MIT licence, see [LICENSE](LICENSE). [three.js](https://threejs.org) is included under its own MIT licence, and the fonts (Inter, Fredoka, JetBrains Mono, Patrick Hand) under the SIL Open Font License. Their licence files are next to them.
