import { withBubble } from '../bubble'
import { makeColors } from '../make-colors.js'

const made = makeColors({
  label: 'Strolling Cat',
  roles: { accent: '#3a3aa8', danger: '#b3261e', success: '#3f7a4c', warning: '#94660f', pro: '#6a4a96' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#ffeddd',
        'surface-1': '#fff7ef',
        'surface-2': '#fffcf8',
        'surface-3': '#fffcf8',
        'text-primary': '#14143c',
        'text-secondary': '#3c3a5c',
        'text-muted': '#524e6b',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1f2433',
        'surface-1': '#2a3042',
        'surface-2': '#2f3549',
        'surface-3': '#343b50',
        'text-primary': '#ece6e0',
        'text-secondary': '#cdc7c5',
        'text-muted': '#b3aeb2',
      },
    },
  },
})

export const problems = made.problems

export const colors = withBubble(made.theme, {
  light: { background: '#44516e', text: '#fff1e4' },
  dark: { background: '#e3d3c3', text: '#1f2433' },
})
