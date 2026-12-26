/* props.js — hand-drawn prop library for /stick-figure. Each prop is SVG markup in a local box,
   origin at the prop's bottom-centre (where it stands on the floor). Ink lines use class "ink". */
(function (G) {
  const P = {};
  const C = { ink: '#1d1d1f', paper: '#fffdf7', wood: '#e9b77a', woodD: '#c98f52', blue: '#8cc4ff', blueL: '#d7ebff', grey: '#d9d4c7', greyD: '#a9a397',
    green: '#9fd89a', greenD: '#5fae63', yellow: '#ffd75e', orange: '#ffb36b', red: '#ff6b6b', pink: '#f7a8c4', brown: '#a8754a', white: '#ffffff', dark: '#3a3a40' };
  const s = (fill) => `fill="${fill}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const l = `fill="none" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  P.desk = `<rect x="-200" y="-190" width="400" height="26" rx="6" ${s(C.wood)}/><path d="M-180 -164 L-172 0 M180 -164 L172 0" ${l}/><rect x="70" y="-164" width="100" height="110" rx="6" ${s(C.woodD)}/><path d="M100 -112 h40" ${l}/>`;
  P.table = `<rect x="-170" y="-150" width="340" height="24" rx="6" ${s(C.wood)}/><path d="M-150 -126 L-140 0 M150 -126 L140 0" ${l}/>`;
  P.chair = `<path d="M-60 -250 L-55 -110" ${l}/><rect x="-70" y="-120" width="130" height="22" rx="6" ${s(C.dark)}/><path d="M-55 -98 L-60 0 M45 -98 L50 0" ${l}/><rect x="-78" y="-262" width="34" height="150" rx="12" ${s(C.dark)}/>`;
  P.laptop = `<path d="M-70 0 L-58 -96 L58 -96 L70 0 Z" ${s(C.grey)}/><path d="M-50 -86 L50 -86 L42 -10 L-42 -10 Z" fill="${C.blueL}" stroke="none"/><rect x="-95" y="-4" width="190" height="12" rx="5" ${s(C.greyD)}/>`;
  P.mug = `<rect x="-26" y="-58" width="52" height="58" rx="8" ${s(C.white)}/><path d="M26 -46 q22 4 18 22 q-4 14 -18 12" ${l}/><path d="M-10 -72 q-6 -10 2 -18 M8 -72 q-6 -10 2 -18" fill="none" stroke="${C.greyD}" stroke-width="4" stroke-linecap="round"/>`;
  P.window = `<rect x="-140" y="-260" width="280" height="240" rx="10" ${s(C.blueL)}/><path d="M0 -260 V-20 M-140 -140 H140" ${l}/><path d="M-110 -200 q10 -22 32 -12 q12 -18 32 -4 q20 2 14 20 h-74 q-12 0 -4 -4z" fill="#fff" stroke="${C.ink}" stroke-width="3.5"/><path d="M40 -100 q8 -16 24 -9 q10 -13 24 -3 q15 2 10 15 h-54 q-9 0 -4 -3z" fill="#fff" stroke="${C.ink}" stroke-width="3.5"/>`;
  P.clock = `<circle cx="0" cy="-60" r="56" ${s(C.white)}/><path d="M0 -60 V-96 M0 -60 L24 -48" ${l}/><circle cx="0" cy="-60" r="5" fill="${C.ink}"/>`;
  P.plant = `<path d="M-40 -70 L-32 0 L32 0 L40 -70 Z" ${s(C.orange)}/><path d="M0 -70 C-10 -120 -60 -130 -70 -170 C-30 -170 -5 -140 0 -100 C5 -150 30 -190 60 -190 C60 -150 25 -120 4 -72" ${s(C.green)}/>`;
  P.lamp = `<path d="M-50 0 h100" ${l}/><path d="M0 0 L-20 -150 L30 -230" ${l}/><path d="M10 -260 L80 -230 L50 -180 Z" ${s(C.yellow)}/>`;
  P.bed = `<rect x="-230" y="-120" width="460" height="70" rx="14" ${s(C.white)}/><rect x="-230" y="-200" width="40" height="200" rx="10" ${s(C.wood)}/><rect x="-180" y="-150" width="120" height="40" rx="18" ${s(C.blueL)}/><path d="M-60 -122 h290 v40 h-290 z" ${s(C.blue)}/><path d="M220 -60 V0" ${l}/>`;
  P.door = `<rect x="-90" y="-330" width="180" height="330" rx="6" ${s(C.wood)}/><circle cx="55" cy="-160" r="9" fill="${C.ink}"/>`;
  P.phone = `<rect x="-34" y="-130" width="68" height="130" rx="14" ${s(C.dark)}/><rect x="-26" y="-118" width="52" height="100" rx="6" fill="${C.blueL}"/>`;
  P.book = `<path d="M-80 0 L-80 -100 Q-40 -116 0 -100 Q40 -116 80 -100 L80 0 Q40 -16 0 0 Q-40 -16 -80 0 Z" ${s(C.white)}/><path d="M0 -100 V0" ${l}/>`;
  P.lightbulb = `<path d="M-40 -110 a52 52 0 1 1 80 0 q-14 16 -14 34 h-52 q0 -18 -14 -34z" ${s(C.yellow)}/><rect x="-26" y="-76" width="52" height="30" rx="6" ${s(C.grey)}/><path d="M-70 -200 l-22 -14 M0 -232 v-24 M70 -200 l22 -14" ${l}/>`;
  P.cloud = `<path d="M-110 0 q-40 0 -36 -36 q4 -34 44 -30 q8 -46 58 -40 q30 -40 74 -10 q46 -10 52 36 q40 6 32 44 q-6 36 -40 36 z" ${s(C.white)}/>`;
  P.sun = `<circle cx="0" cy="-90" r="54" ${s(C.yellow)}/>` + Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return `<path d="M${Math.cos(a) * 70} ${-90 + Math.sin(a) * 70} L${Math.cos(a) * 94} ${-90 + Math.sin(a) * 94}" ${l}/>`; }).join('');
  P.tree = `<rect x="-16" y="-120" width="32" height="120" rx="6" ${s(C.brown)}/><path d="M-90 -130 q-30 -60 20 -90 q10 -60 70 -50 q50 -30 80 20 q50 20 20 80 q10 50 -50 50 h-110 q-50 0 -30 -10z" ${s(C.green)}/>`;
  P.house = `<path d="M-130 0 V-150 L0 -250 L130 -150 V0 Z" ${s(C.white)}/><path d="M-150 -140 L0 -262 L150 -140" ${l}/><rect x="-30" y="-100" width="60" height="100" ${s(C.wood)}/><rect x="50" y="-130" width="50" height="45" ${s(C.blueL)}/>`;
  P.car = `<path d="M-170 -40 q0 -50 40 -56 l40 -50 q20 -20 60 -20 h80 q30 0 50 26 l30 44 q40 6 40 56 v20 h-340 z" ${s(C.red)}/><path d="M-80 -96 l30 -40 h60 v40 z M30 -96 v-40 h40 l30 40 z" ${s(C.blueL)}/><circle cx="-100" cy="-20" r="30" ${s(C.dark)}/><circle cx="100" cy="-20" r="30" ${s(C.dark)}/>`;
  P.coin = `<circle cx="0" cy="-50" r="50" ${s(C.yellow)}/><circle cx="0" cy="-50" r="34" fill="none" stroke="${C.ink}" stroke-width="3.5"/><text x="0" y="-34" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="46" fill="${C.ink}">$</text>`;
  P.money = `<rect x="-90" y="-60" width="180" height="60" rx="6" ${s(C.green)}/><circle cx="0" cy="-30" r="18" fill="none" stroke="${C.ink}" stroke-width="4"/>`;
  P.heart = `<path d="M0 0 C-80 -50 -90 -110 -50 -128 C-25 -138 -6 -120 0 -104 C6 -120 25 -138 50 -128 C90 -110 80 -50 0 0 Z" ${s(C.red)}/>`;
  P.star = `<path d="M0 -130 L28 -72 L92 -64 L44 -22 L58 42 L0 10 L-58 42 L-44 -22 L-92 -64 L-28 -72 Z" transform="translate(0,-42)" ${s(C.yellow)}/>`;
  P.brain = `<path d="M-90 -40 q-30 -40 0 -80 q0 -50 50 -50 q30 -30 70 -6 q50 -10 60 40 q40 30 10 76 q0 40 -50 40 h-90 q-40 0 -50 -20z" ${s(C.pink)}/><path d="M-40 -150 q20 30 -6 60 q30 20 6 60 M40 -146 q-20 30 6 56 q-30 24 0 60" ${l}/>`;
  P.apple = `<path d="M0 -110 q-40 -24 -64 6 q-30 40 0 90 q24 30 64 4 q40 26 64 -4 q30 -50 0 -90 q-24 -30 -64 -6z" transform="translate(0,10)" ${s(C.red)}/><path d="M0 -104 q4 -26 20 -36" ${l}/><path d="M6 -120 q24 -24 44 -8 q-20 18 -44 8z" ${s(C.green)}/>`;
  P.burger = `<path d="M-90 -80 q0 -70 90 -70 q90 0 90 70 z" ${s(C.orange)}/><rect x="-96" y="-80" width="192" height="18" rx="9" ${s(C.green)}/><rect x="-92" y="-62" width="184" height="26" rx="10" ${s(C.brown)}/><path d="M-90 -36 h180 q0 36 -40 36 h-100 q-40 0 -40 -36z" ${s(C.orange)}/>`;
  P.dumbbell = `<rect x="-110" y="-70" width="36" height="70" rx="8" ${s(C.dark)}/><rect x="74" y="-70" width="36" height="70" rx="8" ${s(C.dark)}/><rect x="-74" y="-44" width="148" height="18" rx="6" ${s(C.grey)}/>`;
  P.magnifier = `<circle cx="-20" cy="-120" r="60" ${s(C.blueL)}/><path d="M24 -76 L90 -10" fill="none" stroke="${C.ink}" stroke-width="16" stroke-linecap="round"/>`;
  P.globe = `<circle cx="0" cy="-90" r="80" ${s(C.blue)}/><path d="M-50 -140 q30 10 20 40 q-20 20 0 40 M30 -160 q-10 30 20 50 q30 10 20 50" fill="none" stroke="${C.greenD}" stroke-width="14" stroke-linecap="round"/><circle cx="0" cy="-90" r="80" fill="none" stroke="${C.ink}" stroke-width="5"/>`;
  P.bottle = `<path d="M-30 0 V-120 q0 -20 16 -30 V-180 h28 V-150 q16 10 16 30 V0 Z" ${s(C.blueL)}/><rect x="-16" y="-198" width="32" height="20" rx="4" ${s(C.blue)}/>`;
  P.battery = `<rect x="-90" y="-80" width="170" height="80" rx="12" ${s(C.white)}/><rect x="80" y="-56" width="16" height="32" rx="4" ${s(C.grey)}/><rect x="-78" y="-68" width="90" height="56" rx="6" fill="${C.green}"/>`;
  P.rocket = `<path d="M0 -260 q60 60 50 170 h-100 q-10 -110 50 -170z" ${s(C.white)}/><circle cx="0" cy="-170" r="22" ${s(C.blueL)}/><path d="M-50 -90 l-36 50 l40 -10 z M50 -90 l36 50 l-40 -10 z" ${s(C.red)}/><path d="M-30 -90 q30 80 60 0" ${s(C.orange)}/>`;
  P.chart = `<rect x="-130" y="-220" width="260" height="220" rx="12" ${s(C.white)}/><rect x="-96" y="-90" width="40" height="70" ${s(C.blue)}/><rect x="-36" y="-130" width="40" height="110" ${s(C.green)}/><rect x="24" y="-180" width="40" height="160" ${s(C.orange)}/>`;
  P.floor = `<path d="M-700 0 H700" ${l}/>`;
  P.bricks = (() => { let o = `<rect x="-600" y="0" width="1200" height="220" fill="#e7e1d3"/>`; for (let r = 0; r < 4; r++) for (let c = -7; c < 8; c++) o += `<rect x="${c * 90 + (r % 2) * 45 - 45}" y="${r * 55 + 4}" width="86" height="50" rx="4" fill="none" stroke="#c9c0ad" stroke-width="3"/>`; return o + `<path d="M-600 0 H600" ${l}/>`; })();
  P.names = Object.keys(P);
  G.PROPS = P; G.PALETTE = C;
})(window);
