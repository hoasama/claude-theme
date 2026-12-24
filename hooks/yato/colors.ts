import { withBubble } from '../bubble'
import { makeColors } from '../make-colors.js'

const made = makeColors({
  label: 'Yato Dracula',
  codeTheme: { light: 'github-light', dark: 'dracula' },
  // Chế độ sáng dùng Alucard, bản sáng chính thức của Dracula.
  light: {
    roles: { accent: '#644ac9', danger: '#cb3a2a', success: '#14710a', warning: '#846e15', pro: '#a3144d' },
    gray: {
      anchors: {
        'surface-0': '#f5f0dc',
        'surface-1': '#fffbeb',
        'surface-2': '#fffdf5',
        'surface-3': '#fffdf5',
        'text-primary': '#1f1f1f',
        'text-secondary': '#454237',
        'text-muted': '#5c5745',
      },
    },
  },
  dark: {
    roles: { accent: '#bd93f9', danger: '#ff5555', success: '#50fa7b', warning: '#ffb86c', pro: '#ff79c6' },
    gray: {
      anchors: {
        'surface-0': '#21222c',
        'surface-1': '#282a36',
        'surface-2': '#2c2e3b',
        'surface-3': '#303240',
        'text-primary': '#f8f8f2',
        'text-secondary': '#d5d6dc',
        'text-muted': '#b0b5cc',
      },
    },
    git: { added: '#50fa7b', removed: '#ff7b7b', modified: '#ffb86c' },
  },
})

export const problems = made.problems

export const colors = withBubble(made.theme, {
  light: { background: '#cfcfde', text: '#1f1f1f' },
  dark: { background: '#44475a', text: '#f8f8f2' },
})
