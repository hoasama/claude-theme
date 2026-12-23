import type { ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

const made = makeColors({
  label: 'Sakura Phú Sĩ',
  roles: { accent: '#b03c6a', danger: '#c81e28', success: '#4a7d4a', warning: '#a8720f', pro: '#6f589f' },
  // Bộ màu code riêng, để từ khóa không trùng màu hồng của link và tên hàm không trùng màu đỏ của lỗi.
  codeTheme: { light: 'catppuccin-latte', dark: 'catppuccin-mocha' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f1dbe3',
        'surface-1': '#fdf6f9',
        'surface-2': '#fffcfd',
        'surface-3': '#fffcfd',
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

// makeColors không nhận màu bong bóng, nên thêm sau.
export const colors: NonNullable<ThemeSetArgs['colors']> = {
  ...made.theme,
  inputs: {
    light: {
      ...made.theme.inputs.light,
      'bg-user-message': '#f6c6d5',
      'text-user-message': '#4c1731',
    },
    dark: {
      ...made.theme.inputs.dark,
      'bg-user-message': '#702d4c',
      'text-user-message': '#fee9f0',
    },
  },
}

export const BASE: ThemeSetArgs = { colors, backdrop: { scene: 'fuji', glass: { opacity: 0.85 } } }

// Chữ nằm trên cảnh nền, nên mỗi tin nhắn cần một card đặc phía sau.
export const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    UserMessage: {
      backgroundColor: 'bg-user-message',
      color: 'text-user-message',
      radius: [16, 16, 4, 16],
      paddingX: 16,
      paddingY: 10,
    },
    AssistantMessage: { backgroundColor: 'surface-1', radius: 12, paddingX: 16, paddingY: 12 },
    ToolUse: { backgroundColor: 'surface-1', radius: 12, paddingX: 14, paddingY: 7 },
  },
}
