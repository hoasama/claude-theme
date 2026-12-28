import type { EngineInterface, Register } from 'claude-code'

import { base, look, STOCK, type Theme, THEMES } from './themes'

// Giá trị lưu khi người dùng gỡ theme, nên không theme nào được đặt `id` này.
const DEFAULT = 'default'
const STOCK_NAME = 'Mặc định của Claude'
const PANE = 'themes'

let allowed = false
let current: Theme | undefined
// Lựa chọn đọc được lần cuối trong kho lưu chung của mọi phiên.
let seen: unknown
let sync: { cancel: () => void } | undefined

// App giữ màu của phiên trước khi chuyển sang phiên không có plugin, nên bật riêng cho một repo
// sẽ làm lan màu sang repo khác. Chỉ chạy khi plugin được bật trong cài đặt của người dùng.
async function isForEveryRepo($: EngineInterface) {
  const { enabledPlugins } = await $.settings.read({ source: 'user' })

  return Object.entries(enabledPlugins ?? {}).some(([id, isOn]) => isOn === true && id.startsWith(`${$.plugin.name}@`))
}

async function apply($: EngineInterface, theme: Theme) {
  const set = await $.theme.set(look(theme)).catch(error => {
    // Bản Claude cũ chưa nhận `style` thì vẫn có màu và cảnh nền.
    $.ui.log(String(error))

    return $.theme.set(base(theme))
  })
  current = theme
  $.ui.invalidate('ui.render')
  $.ui.status(set.isDrawn ? undefined : set.reason)
}

// Không dùng `$.theme.clear()`: app gỡ cảnh nền nhưng giữ nguyên màu cũ trên cả cửa sổ.
async function reset($: EngineInterface) {
  await $.theme.set(STOCK)
  current = undefined
  $.ui.invalidate('ui.render')
  $.ui.status(undefined)
}

const show = ($: EngineInterface, theme?: Theme) => (theme ? apply($, theme) : reset($))

// Phiên khác đổi theme thì phiên này đổi theo. Chỉ xét khi giá trị đã lưu thay đổi,
// để lựa chọn chưa lưu được của phiên này không bị đổi ngược.
async function follow($: EngineInterface) {
  const saved = await $.store.get('theme').catch(() => seen)

  if (saved === seen) {
    return
  }
  seen = saved
  const theme = THEMES.find(({ id }) => id === saved)

  if ((theme || saved === DEFAULT) && theme !== current) {
    await show($, theme)
  }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    // Terminal không vẽ theme, đặt vào chỉ làm hiện dòng báo lỗi dưới ô nhập ở mọi repo.
    if (e.surface === 'terminal') {
      return next(e)
    }
    sync?.cancel()
    allowed = await isForEveryRepo($)

    if (!allowed) {
      $.ui.status('Theme chưa chạy: hãy cài plugin với --scope user, không cài riêng cho một repo.')

      return next(e)
    }
    // Không đọc được lựa chọn cũ thì vẫn vẽ theme mặc định.
    seen = await $.store.get('theme').catch(error => $.ui.log(String(error)))
    // Phiên không đặt gì sẽ mang màu còn sót của phiên trước, nên mặc định cũng phải đặt.
    await show($, seen === DEFAULT ? undefined : (THEMES.find(theme => theme.id === seen) ?? THEMES[0]!))
    // Kho lưu không báo khi có thay đổi, nên phải đọc lại định kỳ.
    sync = $.clock.every(2000, () => follow($))

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    const theme = THEMES.find(({ id }) => id === e.props.scene)

    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || !theme) {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={theme.scene} alt={theme.alt} isInteractive />
  })

  on('ui.render', { component: 'ContextMenu' }, ($, e, next) => {
    // Bấm vào link, chữ đang chọn hay code là để làm việc khác.
    if (!allowed || e.props.link || e.props.selection || e.props.code) {
      return next(e)
    }

    const { Button, Text } = $.ui.resolve(e)
    const open = async () => {
      const opened = await $.ui.open({ id: PANE, title: 'Theme' })

      if (!opened.isPlaced) {
        $.ui.toast(`Chưa mở được bảng chọn theme: ${opened.reason}`)
      }
    }

    // Menu của app chỉ nhận hàng phẳng, không có danh sách con, nên các theme nằm trong một bảng riêng.
    return (
      <Button key="themes" onPress={open}>
        Đổi theme… <Text dimColor>Đang dùng: {current?.name ?? STOCK_NAME}</Text>
      </Button>
    )
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, ($, e) => {
    const { Box, Button, Text } = $.ui.resolve(e)
    const choose = async (theme?: Theme) => {
      await show($, theme)
      await $.store.set('theme', theme?.id ?? DEFAULT).catch(() => $.ui.toast('Đã đổi theme nhưng chưa lưu được cho lần sau.'))
    }

    return (
      <Box flexDirection="column" gap={1}>
        {[...THEMES, undefined].map(theme => (
          <Button key={theme?.id ?? DEFAULT} onPress={() => choose(theme)}>
            {theme?.name ?? STOCK_NAME} {theme === current && <Text dimColor>Đang dùng</Text>}
          </Button>
        ))}
      </Box>
    )
  })
}
