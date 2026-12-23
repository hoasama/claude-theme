import { DAY } from './scene-day'
import { NIGHT } from './scene-night'

// Chế độ sáng xem cảnh ban ngày, chế độ tối xem cảnh đêm trăng.
const STYLE = `
.fp1{fill:#df8a95}.fp2{fill:#f0b0b2}.night{display:none}
@media (prefers-color-scheme:dark){.fp1{fill:#d9688f}.fp2{fill:#f5a3bf}.day{display:none}.night{display:inline}}
@keyframes fall{from{transform:translate(-30px,-880px)}to{transform:translate(50px,880px)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes drift{50%{transform:translateX(-70px)}}
@keyframes sway{50%{transform:translate(14px,3px)}}
.fall{animation:fall linear infinite}.spin{animation:spin linear infinite}
.drift{animation:drift ease-in-out infinite}.sway{animation:sway 14s ease-in-out infinite}
`

// Cánh hoa rơi, dùng chung cho cả hai cảnh. Cỡ nhỏ ngang cánh hoa trên cành.
const PETAL =
  'M0-3C-4-5.500-7.900-10-7.900-15C-7.900-19-5.500-22.500-2.600-25L0-21.300L2.600-25C5.500-22.500 7.900-19 7.900-15C7.900-10 4-5.500 0-3Z'

// Số ngẫu nhiên cố định, để cánh hoa luôn rơi cùng một kiểu.
function random(seed: number) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647
}
const r = random(77)
const PETALS = Array.from({ length: 14 }, (_, i) => {
  const x = r() * 1200
  const y = r() * 800
  const seconds = 30 * (0.8 + r() * 0.7)
  const size = 0.35 + r() * 0.4

  return `<g transform="translate(${x.toFixed()} ${y.toFixed()}) scale(${size.toFixed(2)})"><g class="fall" style="animation-duration:${seconds.toFixed(1)}s;animation-delay:-${(r() * seconds).toFixed(1)}s"><g class="spin" style="animation-duration:${(9 + r() * 9).toFixed(1)}s"><path class="fp${1 + (i % 2)}" d="${PETAL}" transform="translate(0 14)"/></g></g></g>`
}).join('')

// Gốc không có viewBox: mỗi cảnh tự bám mép của mình ở mọi cỡ cửa sổ.
export const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"><style>${STYLE}</style>${DAY}${NIGHT}<svg width="100%" height="100%" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">${PETALS}</svg></svg>`
