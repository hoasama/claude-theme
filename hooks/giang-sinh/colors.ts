import { withBubble } from '../bubble'
import { makeColors } from '../make-colors.js'

const made = makeColors({
  label: 'Giáng sinh',
  // Màu nhấn xanh thông, để đỏ chỉ còn dành cho lỗi.
  roles: { accent: '#2f6f5b', danger: '#c02a26', success: '#5a7d2f', warning: '#a06a12', pro: '#6a5f9c' },
  codeTheme: { light: 'catppuccin-latte', dark: 'catppuccin-mocha' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f7efe2',
        'surface-1': '#fdf9f1',
        'surface-2': '#fffdf8',
        'surface-3': '#fffdf8',
        'text-primary': '#2c2019',
        'text-secondary': '#54433a',
        'text-muted': '#625147',
      },
    },
    git: { removed: '#b3141c' },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1d1819',
        'surface-1': '#292223',
        'surface-2': '#2e2627',
        'surface-3': '#322a2b',
        'text-primary': '#f8f0e4',
        'text-secondary': '#ddcfc0',
        'text-muted': '#bfae9e',
      },
    },
    git: { removed: '#ff6f5e' },
  },
})

export const problems = made.problems

export const colors = withBubble(made.theme, {
  light: { background: '#f2c9b8', text: '#4d1a14' },
  dark: { background: '#7a302a', text: '#ffeee4' },
})
