import type { Register } from 'claude-code'

import { BASE, LOOK } from './look'
import { SCENE } from './scene'

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const set = await $.theme.set(LOOK).catch(error => {
      // Bản Claude cũ chưa nhận `style` thì vẫn có màu và cảnh nền.
      $.ui.log(String(error))

      return $.theme.set(BASE)
    })

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || e.props.scene !== 'fuji') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="Núi Phú Sĩ bên hồ, cành anh đào và cánh hoa rơi" isInteractive />
  })
}
