import { withBubble } from '../bubble'
import { makeColors } from '../make-colors.js'

const made = makeColors({
  label: 'Lá phong Torii',
  roles: { accent: '#b4471c', danger: '#b0123f', success: '#4d7a55', warning: '#9a6d12', pro: '#5c6796' },
  codeTheme: { light: 'catppuccin-latte', dark: 'catppuccin-mocha' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f7efea',
        'surface-1': '#fbf6f2',
        'surface-2': '#fffdfb',
        'surface-3': '#fffdfb',
        'text-primary': '#2b1d24',
        'text-secondary': '#533f48',
        'text-muted': '#624e57',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#13141d',
        'surface-1': '#20222f',
        'surface-2': '#252836',
        'surface-3': '#292c3b',
        'text-primary': '#f5ecea',
        'text-secondary': '#d3c8ca',
        'text-muted': '#b5a9ae',
      },
    },
  },
})

export const problems = made.problems

export const colors = withBubble(made.theme, {
  light: { background: '#ffd0bf', text: '#4a1a0c' },
  dark: { background: '#74301f', text: '#ffece5' },
})
