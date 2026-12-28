import { withBubble } from '../bubble'
import { makeColors } from '../make-colors.js'

const made = makeColors({
  label: 'Unbothered Duck',
  roles: { accent: '#c2410c', danger: '#b3261e', success: '#3f7a4c', warning: '#94660f', pro: '#6a4a96' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#fff3d6',
        'surface-1': '#fffaed',
        'surface-2': '#fffdf7',
        'surface-3': '#fffdf7',
        'text-primary': '#2b1d14',
        'text-secondary': '#54402f',
        'text-muted': '#665240',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#241a16',
        'surface-1': '#2e221d',
        'surface-2': '#33261f',
        'surface-3': '#382a23',
        'text-primary': '#f5e9dc',
        'text-secondary': '#d8c8b9',
        'text-muted': '#bfad9d',
      },
    },
  },
})

export const problems = made.problems

export const colors = withBubble(made.theme, {
  light: { background: '#b03a0a', text: '#fff6e6' },
  dark: { background: '#ffd253', text: '#241a16' },
})
