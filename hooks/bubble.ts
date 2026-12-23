import type { ThemeColors, ThemeSetArgs } from 'claude-code'

type Hex = `#${string}`
type Bubble = { background: Hex; text: Hex }

const inputs = ({ background, text }: Bubble) => ({ 'bg-user-message': background, 'text-user-message': text })

// makeColors không nhận màu bong bóng, nên thêm sau.
export const withBubble = (
  theme: ThemeColors,
  bubble: { light: Bubble; dark: Bubble },
): NonNullable<ThemeSetArgs['colors']> => ({
  ...theme,
  inputs: {
    light: { ...theme.inputs.light, ...inputs(bubble.light) },
    dark: { ...theme.inputs.dark, ...inputs(bubble.dark) },
  },
})
