import { withBubble } from '../bubble'
import { makeColors } from '../make-colors.js'

const made = makeColors({
  label: 'Gojo & Geto',
  // Tranh chỉ có đen trắng, nên màu nhấn là xanh lam trầm, gợi màu mắt Gojo.
  roles: { accent: '#38668a', danger: '#b32d27', success: '#4a7a3a', warning: '#97660f', pro: '#5b5090' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f3f3f5',
        'surface-1': '#f9f9fa',
        'surface-2': '#fdfdfe',
        'surface-3': '#fdfdfe',
        'text-primary': '#161618',
        'text-secondary': '#3c3c42',
        'text-muted': '#515158',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0b0b0c',
        'surface-1': '#161618',
        'surface-2': '#1c1c1f',
        'surface-3': '#1f1f22',
        'text-primary': '#f4f4f5',
        'text-secondary': '#cfcfd4',
        'text-muted': '#a6a6ad',
      },
    },
    git: { removed: '#ff7a70' },
  },
})

export const problems = made.problems

// Bong bóng của bạn đảo màu như bong bóng thoại trong tranh.
export const colors = withBubble(made.theme, {
  light: { background: '#1b1b1e', text: '#ffffff' },
  dark: { background: '#f4f4f5', text: '#111113' },
})
