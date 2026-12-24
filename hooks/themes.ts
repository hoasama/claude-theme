import type { ThemeSetArgs } from 'claude-code'

import * as demHoa from './dem-hoa/colors'
import { SCENE as DEM_HOA } from './dem-hoa/scene'
import * as phong from './phong/colors'
import { SCENE as PHONG } from './phong/scene'
import * as sakura from './sakura/colors'
import { SCENE as SAKURA } from './sakura/scene'

// `id` vừa là tên cảnh nền, vừa là giá trị lưu lựa chọn. Theme đầu tiên là mặc định.
export const THEMES = [
  { id: 'sakura', name: 'Sakura Phú Sĩ', ...sakura, scene: SAKURA, alt: 'Núi Phú Sĩ bên hồ, cành anh đào và cánh hoa rơi' },
  { id: 'phong', name: 'Lá phong Torii', ...phong, scene: PHONG, alt: 'Núi Phú Sĩ bên hồ, cổng torii và lá phong rơi' },
  { id: 'dem-hoa', name: 'Đêm anh đào', ...demHoa, scene: DEM_HOA, alt: 'Núi Phú Sĩ dưới trăng tròn, anh đào hai bên và cánh hoa rơi' },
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
