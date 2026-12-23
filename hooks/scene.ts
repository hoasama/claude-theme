// Cảnh nền Phú Sĩ: một SVG tĩnh, dựng một lần khi mod nạp.
type Point = [number, number]

// [sáng, tối]. Lớp CSS fN tô màu nền, sN tô nét, theo đúng thứ tự này.
const PALETTE: [string, string][] = [
  ['#6f4a44', '#55403f'], // 0 cành
  ['#d9608a', '#b9587d'], // 1 cánh đậm
  ['#ec8cab', '#e093ae'], // 2 cánh nhạt
  ['#7f2347', '#e0a34a'], // 3 nhị
  ['#36426f', '#3b4474'], // 4 đá núi, bờ xa
  ['#ffffff', '#b4bcdf'], // 5 tuyết, mây, sóng
  ['#9fc0de', '#6480bb'], // 6 hồ, phía xa
  ['#ee5f55', '#f3e2bd'], // 7 mặt trời, trăng
  ['#8aa0d8', '#7480b8'], // 8 bóng trên tuyết
  ['#b4cfe6', '#2c3a68'], // 9 hồ, phía gần
]
const vars = (mode: 0 | 1) => PALETTE.map((pair, i) => `--c${i}:${pair[mode]}`).join(';')

const STYLE = `
svg{${vars(0)};--cloud:.85}
@media (prefers-color-scheme:dark){svg{${vars(1)};--cloud:.16}}
${PALETTE.map((_, i) => `.f${i}{fill:var(--c${i})}.s${i}{stroke:var(--c${i})}`).join('')}
.near{stop-color:var(--c9)}.far{stop-color:var(--c6)}.cloud{opacity:var(--cloud)}
@keyframes fall{from{transform:translate(-30px,-880px)}to{transform:translate(50px,880px)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes drift{50%{transform:translateX(-70px)}}
.fall{animation:fall linear infinite}.spin{animation:spin linear infinite}.drift{animation:drift ease-in-out infinite}
`

// Hoa anh đào: năm cánh bầu dục tách rời, đầu cánh hai mũi nhọn, nhị mười tia.
const PETAL = 'M0-3C-4-5.500-7.900-10-7.900-15C-7.900-19-5.500-22.500-2.600-25L0-21.300L2.600-25C5.500-22.500 7.900-19 7.900-15C7.900-10 4-5.500 0-3Z'
const rays = Array.from({ length: 10 }, (_, i) => {
  const turn = (i * Math.PI) / 5
  const length = i % 2 ? 8.4 : 7.2

  return [(Math.sin(turn) * length).toFixed(1), (-Math.cos(turn) * length).toFixed(1)]
})
const FLOWER = `<g id="flower">${[0, 72, 144, 216, 288]
  .map(turn => `<path class="${turn % 144 ? 'f1' : 'f2'}" d="${PETAL}" transform="rotate(${turn})"/>`)
  .join('')}<path class="s3" d="${rays.map(([x, y]) => `M0 0L${x} ${y}`).join('')}" stroke-width=".9"/><g class="f3">${rays
  .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2"/>`)
  .join('')}</g></g>`

// [x, y, cỡ]
const FLOWERS: [number, number, number][] = [[362, 92, 1.3], [315, 86, 1], [342, 172, 1.2], [295, 130, .9], [240, 104, 1.4], [188, 208, 1.2], [148, 162, 1], [130, 224, 1.5], [104, 128, 1.1], [170, 86, 1], [80, 54, 1.4], [30, 40, 1.1]]
const BRANCH = `<g class="s0" fill="none" stroke-linecap="round"><path stroke-width="13" d="M-20 20C70 40 120 90 200 100"/><path stroke-width="7" d="M200 100C260 108 300 80 360 92M100 66C120 130 100 170 130 220"/><path stroke-width="4" d="M270 98C290 130 320 140 340 170M112 140C150 160 160 170 190 210"/></g>${FLOWERS.map(
  ([x, y, size]) => `<use href="#flower" transform="translate(${x} ${y}) scale(${size})"/>`,
).join('')}`

// Số ngẫu nhiên cố định, để cánh hoa luôn rơi cùng một kiểu.
function random(seed: number) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647
}
const r = random(77)
const PETALS = Array.from({ length: 14 }, (_, i) => {
  const x = r() * 1200
  const y = r() * 800
  const seconds = 30 * (0.8 + r() * 0.7)
  const size = 0.6 + r() * 0.8

  return `<g transform="translate(${x.toFixed()} ${y.toFixed()}) scale(${size.toFixed(2)})"><g class="fall" style="animation-duration:${seconds.toFixed(1)}s;animation-delay:-${(r() * seconds).toFixed(1)}s"><g class="spin" style="animation-duration:${(9 + r() * 9).toFixed(1)}s"><path class="f${1 + (i % 2)}" d="${PETAL}" transform="translate(0 14)"/></g></g></g>`
}).join('')

// Núi kiểu khắc gỗ. Gốc tọa độ là miệng núi; mỗi cạnh hơi cong như nét cọ.
function brush(points: Point[], bend = 0.05) {
  let [px, py] = [0, 0]

  return `${points
    .map(([x, y], i) => {
      const step = i
        ? `Q${((px + x) / 2 - (y - py) * bend).toFixed(1)} ${((py + y) / 2 + (x - px) * bend).toFixed(1)} ${x} ${y}`
        : `M${x} ${y}`
      ;[px, py] = [x, y]

      return step
    })
    .join('')}Z`
}
const rim: Point[] = [[-28, 4], [-20, 1], [-13, 3], [-5, -1], [5, 2], [14, -1], [23, 1], [30, 4]]
const leftSlope: Point[] = [[-205, 116], [-175, 98], [-140, 78], [-100, 52], [-60, 24]]
const rightSlope: Point[] = [[52, 24], [80, 50], [115, 76], [150, 98]]
const ROCK = brush([[-268, 160], [-245, 142], ...leftSlope, ...rim, ...rightSlope, [185, 116], [225, 140], [258, 162], [236, 170], [250, 177], [220, 181], [236, 187], [200, 190], [214, 197], [172, 197], [184, 204], [148, 201], [118, 208], [78, 204], [30, 209], [-20, 204], [-62, 208], [-92, 203], [-150, 207], [-138, 199], [-182, 203], [-168, 193], [-206, 197], [-190, 188], [-224, 188], [-208, 179], [-238, 182], [-226, 173], [-252, 177], [-238, 168]], .02)
const SNOW = brush([...leftSlope, ...rim, ...rightSlope, [166, 108], [112, 86], [158, 136], [92, 88], [122, 138], [70, 82], [84, 124], [52, 86], [54, 114], [38, 96], [22, 126], [10, 112], [-14, 146], [-22, 118], [-52, 158], [-46, 112], [-88, 162], [-68, 104], [-124, 154], [-90, 100], [-160, 152], [-110, 94], [-186, 142], [-132, 94], [-204, 128], [-152, 96]])
const SHADE = brush([[13, 2], [23, 1], [30, 4], ...rightSlope, [106, 80], [128, 110], [84, 74], [98, 108], [62, 66], [68, 92], [42, 56], [40, 70], [26, 38], [20, 20]])
const GLEAM = brush([[27, 14], [46, 36], [74, 60], [52, 50], [34, 30]]) + brush([[66, 50], [88, 70], [108, 90], [82, 74]])

const WAVES = [
  { seconds: 46, className: 's5', width: 1.4, opacity: 0.6, d: 'M30 694q7.5-4 15 0t15 0t15 0t15 0t15 0t15 0t15 0t15 0M260 698q7.5-4 15 0t15 0t15 0t15 0t15 0t15 0t15 0t15 0t15 0t15 0M520 693q7.5-4 15 0t15 0t15 0t15 0t15 0t15 0t15 0t15 0M760 697q7.5-4 15 0t15 0t15 0t15 0t15 0t15 0t15 0t15 0t15 0t15 0M1010 700q7.5-4 15 0t15 0t15 0t15 0t15 0t15 0t15 0t15 0' },
  { seconds: 34, className: 's5', width: 2, opacity: 0.7, d: 'M90 716q10.5-6 21 0t21 0t21 0t21 0t21 0t21 0t21 0t21 0M400 722q10.5-6 21 0t21 0t21 0t21 0t21 0t21 0t21 0t21 0t21 0t21 0M720 717q10.5-6 21 0t21 0t21 0t21 0t21 0t21 0t21 0t21 0M1020 724q10.5-6 21 0t21 0t21 0t21 0t21 0t21 0M20 744q12-7 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0M1050 750q12-7 24 0t24 0t24 0t24 0t24 0t24 0' },
  { seconds: 26, className: 's5', width: 2.6, opacity: 0.8, d: 'M120 778q15-9 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0M480 788q15-9 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0M900 784q15-9 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0' },
  { seconds: 34, className: 's7', width: 2.4, opacity: 0.7, d: 'M1052 710q8-5 16 0t16 0t16 0t16 0t16 0t16 0M1040 736q10-6 20 0t20 0t20 0t20 0t20 0t20 0M1060 766q11-6 22 0t22 0t22 0t22 0' },
]
  .map(
    wave =>
      `<path class="drift ${wave.className}" style="animation-duration:${wave.seconds}s" d="${wave.d}" fill="none" stroke-width="${wave.width}" stroke-linecap="round" opacity="${wave.opacity}"/>`,
  )
  .join('')
const cloud = (x: number, y: number, seconds: number) =>
  `<g class="drift f5 cloud" style="animation-duration:${seconds}s"><rect x="${x}" y="${y}" width="230" height="22" rx="11"/><rect x="${x + 60}" y="${y + 22}" width="250" height="22" rx="11"/></g>`

// Gốc không có viewBox: núi và hồ bám góc phải dưới, cành hoa bám góc trái trên, ở mọi cỡ cửa sổ.
export const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"><style>${STYLE}</style><defs><linearGradient id="lake" x1="0" y1="0" x2="0" y2="1"><stop class="far" offset="0"/><stop class="near" offset="1"/></linearGradient>${FLOWER}</defs><svg width="100%" height="100%" viewBox="0 0 1200 800" preserveAspectRatio="xMaxYMax slice"><circle class="f7" cx="1100" cy="432" r="104"/><path class="f4" d="M0 686V664Q90 642 190 658T400 652T620 664T840 656T1200 666V686Z" opacity=".3"/><g transform="translate(1100 452) scale(1.5)"><path class="f4 s4" d="${ROCK}" stroke-linejoin="round"/><path class="f5" d="${SNOW}"/><path class="f8" d="${SHADE}"/><path class="f5" d="${GLEAM}"/></g><path d="M0 682H1200V800H0Z" fill="url(#lake)"/>${WAVES}${cloud(860, 560, 50)}${cloud(420, 590, 64)}</svg><svg width="100%" height="100%" viewBox="0 0 1200 800" preserveAspectRatio="xMinYMin slice">${BRANCH}${PETALS}</svg></svg>`
