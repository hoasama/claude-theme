import type { ThemeSetArgs } from 'claude-code'
import { expect, test } from 'claude-code/testing'

import { colors, problems } from '../hooks/look'
import { checkColors } from '../hooks/make-colors.js'
import { SCENE } from '../hooks/scene'

const BACKDROP = {
  plugin: 'fuji-sakura',
  component: 'Backdrop',
  requestId: 'backdrop',
  props: { scene: 'fuji', plugin: 'fuji-sakura', glass: { blur: 16, opacity: 0.85 } },
} as const

test('the app accepts the colors', async () => {
  expect(problems.filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
  expect(checkColors(colors).filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
})

test('an older build without style still gets colors and the scene', async ($, on) => {
  const sets: ThemeSetArgs[] = []
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('ui.log', () => ({ value: undefined }))
  on('theme.set', (_, e) => {
    sets.push(e)
    if (e.style) throw new Error('unknown attribute: style')

    return { value: { isDrawn: true, requestId: 'theme' } }
  })

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  expect(sets.length).toBe(2)
  expect(sets[1]?.backdrop).toEqual({ scene: 'fuji', glass: { opacity: 0.85 } })
})

test('says why when nothing draws the theme', async ($, on) => {
  const shown: unknown[] = []
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('theme.set', () => ({ value: { isDrawn: false, reason: 'no client' } }))
  on('ui.status', (_, e) => {
    shown.push(e)

    return { value: undefined }
  })

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  expect(JSON.stringify(shown)).toContain('no client')
})

test('the scene draws on desktop and mobile, within the size limit', async $ => {
  // Bản viết lại của desktop dài thêm khoảng 4%, nên giữ xa mức 131072.
  expect(SCENE.length < 105_000).toBe(true)
  expect(/NaN|undefined/.test(SCENE)).toBe(false)

  for (const surface of ['desktop', 'mobile'] as const) {
    const ui = await $.ui.mount({ ...BACKDROP, surface })
    expect(await ui.find({ type: 'Svg' })).toBeDefined()
    await ui.unmount()
  }
})
