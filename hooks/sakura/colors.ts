import { withBubble } from '../bubble'
import { makeColors } from '../make-colors.js'

const made = makeColors({
  label: 'Sakura Phú Sĩ',
  roles: { accent: '#b03c6a', danger: '#c81e28', success: '#4a7d4a', warning: '#a8720f', pro: '#6f589f' },
  // Bộ màu code riêng, để từ khóa không trùng màu hồng của link và tên hàm không trùng màu đỏ của lỗi.
  codeTheme: { light: 'catppuccin-latte', dark: 'catppuccin-mocha' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f3e6dd',
        'surface-1': '#fdf8f4',
        'surface-2': '#fffdfb',
        'surface-3': '#fffdfb',
        'text-primary': '#33202b',
        'text-secondary': '#574050',
        'text-muted': '#654c5a',
      },
    },
    git: { removed: '#b3141c' },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#17121d',
        'surface-1': '#2b2335',
        'surface-2': '#332a3e',
        'surface-3': '#3a3046',
        'text-primary': '#f8ebf1',
        'text-secondary': '#dac7d2',
        'text-muted': '#bba7b3',
      },
    },
    git: { removed: '#ff6f5e' },
  },
})

export const problems = made.problems

export const colors = withBubble(made.theme, {
  light: { background: '#f6c6d5', text: '#4c1731' },
  dark: { background: '#702d4c', text: '#fee9f0' },
})
