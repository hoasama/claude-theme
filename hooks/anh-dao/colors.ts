import { withBubble } from '../bubble'
import { makeColors } from '../make-colors.js'

const made = makeColors({
  label: 'Hoa anh đào',
  roles: { accent: '#b23a5c', danger: '#b3261e', success: '#4d7a55', warning: '#94690f', pro: '#66609a' },
  codeTheme: { light: 'catppuccin-latte', dark: 'catppuccin-mocha' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f8f0e6',
        'surface-1': '#fcf7f0',
        'surface-2': '#fffdf9',
        'surface-3': '#fffdf9',
        'text-primary': '#2c2024',
        'text-secondary': '#524046',
        'text-muted': '#614f55',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#161a30',
        'surface-1': '#21263f',
        'surface-2': '#272c47',
        'surface-3': '#2c314e',
        'text-primary': '#f6ecee',
        'text-secondary': '#d5cad3',
        'text-muted': '#b8adba',
      },
    },
  },
})

export const problems = made.problems

export const colors = withBubble(made.theme, {
  light: { background: '#fbd3d3', text: '#4b1626' },
  dark: { background: '#70304a', text: '#ffebf0' },
})
