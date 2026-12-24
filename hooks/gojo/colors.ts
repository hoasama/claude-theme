import { withBubble } from '../bubble'
import { makeColors } from '../make-colors.js'

const made = makeColors({
  label: 'Gojo Satoru',
  // Màu nhấn lấy từ vệt sáng trên áo.
  roles: { accent: '#2459ab', danger: '#ae2536', success: '#3f7a4c', warning: '#94660f', pro: '#54498f' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f0f5fd',
        'surface-1': '#f8fbff',
        'surface-2': '#fcfdff',
        'surface-3': '#fcfdff',
        'text-primary': '#0a1c3a',
        'text-secondary': '#31435f',
        'text-muted': '#465772',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0b1426',
        'surface-1': '#121d33',
        'surface-2': '#162239',
        'surface-3': '#19263f',
        'text-primary': '#edf3fc',
        'text-secondary': '#c6d2e6',
        'text-muted': '#a3b2cb',
      },
    },
  },
})

export const problems = made.problems

export const colors = withBubble(made.theme, {
  light: { background: '#0c2348', text: '#f3f8ff' },
  dark: { background: '#c9dcf7', text: '#0a1c3a' },
})
