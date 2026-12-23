import { withBubble } from '../bubble'
import { makeColors } from '../make-colors.js'

const made = makeColors({
  label: 'Đêm anh đào',
  roles: { accent: '#9a4593', danger: '#c81e28', success: '#4a7d4a', warning: '#a8720f', pro: '#5f5fae' },
  // Bộ màu code riêng, để từ khóa không trùng màu hồng của link và tên hàm không trùng màu đỏ của lỗi.
  codeTheme: { light: 'catppuccin-latte', dark: 'catppuccin-mocha' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#ece6f4',
        'surface-1': '#faf7fd',
        'surface-2': '#fefdff',
        'surface-3': '#fefdff',
        'text-primary': '#271f3b',
        'text-secondary': '#483d60',
        'text-muted': '#594d70',
      },
    },
    git: { removed: '#b3141c' },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#14152e',
        'surface-1': '#232447',
        'surface-2': '#27284d',
        'surface-3': '#2b2c53',
        'text-primary': '#f3ecf8',
        'text-secondary': '#d2c8e0',
        'text-muted': '#b3a8c8',
      },
    },
    git: { removed: '#ff6f5e' },
  },
})

export const problems = made.problems

export const colors = withBubble(made.theme, {
  light: { background: '#e6c8ea', text: '#3d1a4c' },
  dark: { background: '#643570', text: '#fbeafa' },
})
