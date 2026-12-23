import type { ThemeSetArgs } from 'claude-code'
import { expect, mock, test } from 'claude-code/testing'

import { checkColors } from '../hooks/make-colors.js'
import { THEMES } from '../hooks/themes'

const PLUGIN = 'phu-si-themes'
const START = { cwd: '/', surface: 'desktop', isInteractive: true } as const
const MENU = { plugin: PLUGIN, surface: 'desktop', component: 'ContextMenu' } as const

for (const { id, name, colors, problems, scene } of THEMES) {
  test(`${name}: the app accepts the colors`, async () => {
    expect(problems.filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
    expect(checkColors(colors).filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
  })

  test(`${name}: the scene draws on desktop and mobile, within the size limit`, async $ => {
    // Bản viết lại của desktop dài thêm khoảng 4%, nên giữ xa mức 131072.
    expect(scene.length < 105_000).toBe(true)
    expect(/NaN|undefined/.test(scene)).toBe(false)

    for (const surface of ['desktop', 'mobile'] as const) {
      const ui = await $.ui.mount({
        plugin: PLUGIN,
        component: 'Backdrop',
        requestId: 'backdrop',
        props: { scene: id, plugin: PLUGIN, glass: { blur: 16, opacity: 0.85 } },
        surface,
      })
      expect(await ui.find({ type: 'Svg' })).toBeDefined()
      await ui.unmount()
    }
  })
}

test('an older build without style still gets colors and the scene', async ($, on) => {
  const sets: ThemeSetArgs[] = []
  mock.store(on)
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('ui.log', () => ({ value: undefined }))
  on('theme.set', (_, e) => {
    sets.push(e)
    if (e.style) throw new Error('unknown attribute: style')

    return { value: { isDrawn: true, requestId: 'theme' } }
  })

  await $.session.start(START)

  expect(sets.length).toBe(2)
  expect(sets[1]?.backdrop).toEqual({ scene: 'sakura', glass: { opacity: 0.85 } })
})

test('says why when nothing draws the theme, until something does', async ($, on) => {
  const shown: unknown[] = []
  let isDrawn = false
  mock.store(on)
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('theme.set', () => ({ value: isDrawn ? { isDrawn, requestId: 'theme' } : { isDrawn, reason: 'no client' } }))
  on('ui.status', (_, e) => {
    shown.push(e.text)

    return { value: undefined }
  })

  await $.session.start(START)
  isDrawn = true
  await $.session.start(START)

  expect(shown).toEqual(['no client', undefined])
})

test('the right-click menu switches the theme, and the next session keeps it', async ($, on) => {
  const scenes: unknown[] = []
  mock.store(on)
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('theme.set', (_, e) => {
    scenes.push(e.backdrop && 'scene' in e.backdrop && e.backdrop.scene)

    return { value: { isDrawn: true, requestId: 'theme' } }
  })

  await $.session.start(START)
  const ui = await $.ui.mount({ ...MENU, props: {} })
  expect((await ui.find({ key: 'sakura' }))?.text).toContain('Đang dùng')
  await ui.press({ key: 'phong' })
  await ui.unmount()

  const again = await $.ui.mount({ ...MENU, props: {} })
  expect((await again.find({ key: 'phong' }))?.text).toContain('Đang dùng')
  expect((await again.find({ key: 'sakura' }))?.text.includes('Đang dùng')).toBe(false)
  await again.unmount()

  await $.session.start(START)
  expect(scenes).toEqual(['sakura', 'phong', 'phong'])
})

test('a link, a selection or code gets no theme rows', async $ => {
  for (const props of [
    { link: { href: 'https://example.com' } },
    { selection: { text: 'a' } },
    { code: { text: 'a', isBlock: true } },
  ]) {
    const ui = await $.ui.mount({ ...MENU, props })
    expect(await ui.find({ type: 'Button' })).toBeUndefined()
    await ui.unmount()
  }
})

test('a store that fails still gets a theme, and says the choice was not kept', async ($, on) => {
  const scenes: unknown[] = []
  const toasts: unknown[] = []
  const fail = () => {
    throw new Error('locked')
  }
  on('store.get', fail)
  on('store.set', fail)
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('ui.log', () => ({ value: undefined }))
  on('ui.toast', (_, e) => {
    toasts.push(e)

    return { value: undefined }
  })
  on('theme.set', (_, e) => {
    scenes.push(e.backdrop && 'scene' in e.backdrop && e.backdrop.scene)

    return { value: { isDrawn: true, requestId: 'theme' } }
  })

  await $.session.start(START)
  const ui = await $.ui.mount({ ...MENU, props: {} })
  await ui.press({ key: 'phong' })
  await ui.unmount()

  expect(scenes).toEqual(['sakura', 'phong'])
  expect(toasts.length).toBe(1)
})
