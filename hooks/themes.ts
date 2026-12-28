import type { ThemeSetArgs } from 'claude-code'

import * as anhDao from './anh-dao/colors'
import { SCENE as ANH_DAO } from './anh-dao/scene'
import * as giangSinh from './giang-sinh/colors'
import { SCENE as GIANG_SINH } from './giang-sinh/scene'
import * as gojoGeto from './gojo-geto/colors'
import { SCENE as GOJO_GETO } from './gojo-geto/scene'
import * as gojo from './gojo/colors'
import { SCENE as GOJO } from './gojo/scene'
import * as meo from './meo/colors'
import { SCENE as MEO } from './meo/scene'
import * as phong from './phong/colors'
import { SCENE as PHONG } from './phong/scene'
import * as yato from './yato/colors'
import { SCENE as YATO } from './yato/scene'

// `veil` là độ đậm lớp app phủ lên cảnh nền quanh khung chat.
// `id` vừa là tên cảnh nền, vừa là giá trị lưu lựa chọn. Theme đầu tiên là mặc định.
export const THEMES = [
  { id: 'phong', name: 'Lá phong Torii', ...phong, scene: PHONG, veil: 0.85, alt: 'Núi Phú Sĩ bên hồ, cổng torii và lá phong rơi' },
  { id: 'anh-dao', name: 'Hoa anh đào', ...anhDao, scene: ANH_DAO, veil: 0.85, alt: 'Cành hoa anh đào, chùa và núi Phú Sĩ bên hồ, cánh hoa rơi' },
  { id: 'giang-sinh', name: 'Giáng sinh', ...giangSinh, scene: GIANG_SINH, veil: 0.85, alt: 'Cây thông Noel phủ tuyết và hộp quà trên đồi tuyết' },
  { id: 'gojo-geto', name: 'Gojo & Geto', ...gojoGeto, scene: GOJO_GETO, veil: 0.85, alt: 'Gojo và Geto phiên bản chibi gọi tên nhau ở hai góc dưới' },
  { id: 'gojo', name: 'Gojo Satoru', ...gojo, scene: GOJO, veil: 0.85, alt: 'Gojo Satoru đeo kính đen ngước nhìn trời xanh, chữ tiếng Nhật phía trên' },
  { id: 'yato', name: 'Yato Dracula', ...yato, scene: YATO, veil: 0.6, alt: 'Yato ôm má há miệng hoảng hốt trên nền màu Dracula' },
  { id: 'meo', name: 'Mèo đi dạo', ...meo, scene: MEO, veil: 0.85, alt: 'Chú mèo thong thả bước đi, để lại dấu chân mờ dần phía sau' },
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
