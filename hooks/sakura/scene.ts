import { FALL, PETALS } from '../petals'
import { DAY } from './scene-day'
import { NIGHT } from './scene-night'

// Chế độ sáng xem cảnh ban ngày, chế độ tối xem cảnh đêm trăng.
const STYLE = `
.fp1{fill:#df8a95}.fp2{fill:#f0b0b2}.night{display:none}
@media (prefers-color-scheme:dark){.fp1{fill:#d9688f}.fp2{fill:#f5a3bf}.day{display:none}.night{display:inline}}
${FALL}@keyframes drift{50%{transform:translateX(-70px)}}
@keyframes sway{50%{transform:translate(14px,3px)}}
.drift{animation:drift ease-in-out infinite}.sway{animation:sway 14s ease-in-out infinite}
`

// Gốc không có viewBox: mỗi cảnh tự bám mép của mình ở mọi cỡ cửa sổ.
export const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"><style>${STYLE}</style>${DAY}${NIGHT}<svg width="100%" height="100%" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">${PETALS}</svg></svg>`
