import type { ThemeSetArgs } from 'claude-code'

import * as giangSinh from './giang-sinh/colors'
import { SCENE as GIANG_SINH } from './giang-sinh/scene'
import * as meo from './meo/colors'
import { SCENE as MEO } from './meo/scene'
import * as duck from './duck/colors'
import { SCENE as DUCK } from './duck/scene'

// `veil` là độ đậm lớp app phủ lên cảnh nền quanh khung chat.
// `id` vừa là tên cảnh nền, vừa là giá trị lưu lựa chọn. Theme đầu tiên là mặc định.
export const THEMES = [
  { id: 'giang-sinh', name: 'Giáng sinh', ...giangSinh, scene: GIANG_SINH, veil: 0.85, alt: 'Cây thông Noel phủ tuyết và hộp quà trên đồi tuyết' },
  { id: 'meo', name: 'Mèo đi dạo', ...meo, scene: MEO, veil: 0.85, alt: 'Chú mèo thong thả bước đi, để lại dấu chân mờ dần phía sau' },
  { id: 'duck', name: 'Unbothered Duck', ...duck, scene: DUCK, veil: 0.85, alt: 'Chú vịt cầm cốc ngồi thản nhiên cạnh chiếc laptop bốc cháy' },
]

// Giao diện gốc của app: token nào bỏ trống thì app dùng màu của chính nó.
export const STOCK: ThemeSetArgs = {
  colors: { v: 1, id: 'default', label: 'Mặc định của Claude', inputs: { light: {}, dark: {} } },
}

export type Theme = (typeof THEMES)[number]

export const base = (theme: Theme): ThemeSetArgs => ({
  colors: theme.colors,
  backdrop: { scene: theme.id, glass: { opacity: theme.veil } },
})

// Chữ nằm trên cảnh nền, nên mỗi tin nhắn cần một card đặc phía sau.
export const look = (theme: Theme): ThemeSetArgs => ({
  ...base(theme),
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
})
