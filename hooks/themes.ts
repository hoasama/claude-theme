import type { ThemeSetArgs } from 'claude-code'

import * as giangSinh from './giang-sinh/colors'
import { SCENE as GIANG_SINH } from './giang-sinh/scene'
import * as gojoGeto from './gojo-geto/colors'
import { SCENE as GOJO_GETO } from './gojo-geto/scene'
import * as gojo from './gojo/colors'
import { SCENE as GOJO } from './gojo/scene'
import * as phong from './phong/colors'
import { SCENE as PHONG } from './phong/scene'

// `id` vừa là tên cảnh nền, vừa là giá trị lưu lựa chọn. Theme đầu tiên là mặc định.
export const THEMES = [
  { id: 'phong', name: 'Lá phong Torii', ...phong, scene: PHONG, alt: 'Núi Phú Sĩ bên hồ, cổng torii và lá phong rơi' },
  { id: 'giang-sinh', name: 'Giáng sinh', ...giangSinh, scene: GIANG_SINH, alt: 'Cây thông Noel trong phòng gỗ ấm, hộp quà và cửa sổ tuyết rơi' },
  { id: 'gojo-geto', name: 'Gojo & Geto', ...gojoGeto, scene: GOJO_GETO, alt: 'Gojo và Geto phiên bản chibi gọi tên nhau ở hai góc dưới' },
  { id: 'gojo', name: 'Gojo Satoru', ...gojo, scene: GOJO, alt: 'Gojo Satoru đeo kính đen ngước nhìn trời xanh, chữ tiếng Nhật phía trên' },
]

// Giao diện gốc của app: token nào bỏ trống thì app dùng màu của chính nó.
export const STOCK: ThemeSetArgs = {
  colors: { v: 1, id: 'default', label: 'Mặc định của Claude', inputs: { light: {}, dark: {} } },
}

export type Theme = (typeof THEMES)[number]

export const base = (theme: Theme): ThemeSetArgs => ({
  colors: theme.colors,
  backdrop: { scene: theme.id, glass: { opacity: 0.85 } },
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
