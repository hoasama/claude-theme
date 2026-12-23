import type { EngineInterface, Register } from 'claude-code'

import { base, look, type Theme, THEMES } from './themes'

let current = THEMES[0]!

async function apply($: EngineInterface, theme: Theme) {
  const set = await $.theme.set(look(theme)).catch(error => {
    // Bản Claude cũ chưa nhận `style` thì vẫn có màu và cảnh nền.
    $.ui.log(String(error))

    return $.theme.set(base(theme))
  })
  current = theme
  $.ui.status(set.isDrawn ? undefined : set.reason)
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    // Không đọc được lựa chọn cũ thì vẫn vẽ theme mặc định.
    const saved = await $.store.get('theme').catch(error => $.ui.log(String(error)))
    await apply($, THEMES.find(theme => theme.id === saved) ?? THEMES[0]!)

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
    if (e.props.link || e.props.selection || e.props.code) {
      return next(e)
    }

    const { Box, Button, Text } = $.ui.resolve(e)
    const choose = async (theme: Theme) => {
      await apply($, theme)
      $.ui.invalidate('ui.render')
      await $.store.set('theme', theme.id).catch(() => $.ui.toast('Đã đổi theme nhưng chưa lưu được cho lần sau.'))
    }

    return (
      <Box flexDirection="column">
        {THEMES.map(theme => (
          <Button key={theme.id} onPress={() => choose(theme)}>
            Theme: {theme.name} {theme === current && <Text dimColor>Đang dùng</Text>}
          </Button>
        ))}
      </Box>
    )
  })
}
