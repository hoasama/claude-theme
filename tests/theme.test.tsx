import type { On, SettingsSource, ThemeSetArgs } from 'claude-code'
import { expect, mock, test } from 'claude-code/testing'

import { checkColors } from '../hooks/make-colors.js'
import { STOCK, THEMES } from '../hooks/themes'

const PLUGIN = 'phu-si-themes'
const START = { cwd: '/', surface: 'desktop', isInteractive: true } as const
const MENU = { plugin: PLUGIN, surface: 'desktop', component: 'ContextMenu' } as const
const PANE = {
  plugin: PLUGIN,
  surface: 'desktop',
  component: 'Pane',
  requestId: 'themes',
  props: {
    title: 'Theme',
    isFocused: false,
    bodyColumns: 40,
    placement: 'dock',
    scroll: { offset: 0, bodyRows: 20 },
    view: {},
  },
} as const

// Plugin chỉ được bật trong cài đặt của `source`, các nguồn khác ghi rõ là tắt.
const enabledFor = (on: On, source: SettingsSource) =>
  on('settings.read', (_, e) => ({
    value: { enabledPlugins: { [`${PLUGIN}@claude-theme`]: !e.source || e.source === source } },
  }))

for (const { id, name, colors, problems, scene } of THEMES) {
  test(`${name}: the app accepts the colors`, async () => {
    expect(problems.filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
    expect(checkColors(colors).filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
  })

  test(`${name}: the scene draws on desktop and mobile, within the size limit`, async $ => {
    // Bản viết lại của desktop dài thêm khoảng 4%, nên giữ xa mức 131072.
    expect(scene.length < 120_000).toBe(true)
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
  enabledFor(on, 'user')
  on('ui.log', () => ({ value: undefined }))
  on('theme.set', (_, e) => {
    sets.push(e)
    if (e.style) throw new Error('unknown attribute: style')

    return { value: { isDrawn: true, requestId: 'theme' } }
  })

  await $.session.start(START)

  expect(sets.length).toBe(2)
  expect(sets[1]?.backdrop).toEqual({ scene: 'phong', glass: { opacity: 0.85 } })
})

test('says why when nothing draws the theme, until something does', async ($, on) => {
  const shown: unknown[] = []
  let isDrawn = false
  mock.store(on)
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  enabledFor(on, 'user')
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

test('the pane switches the theme, and the next session keeps it', async ($, on) => {
  const scenes: unknown[] = []
  mock.store(on)
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  enabledFor(on, 'user')
  on('theme.set', (_, e) => {
    scenes.push(e.backdrop && 'scene' in e.backdrop && e.backdrop.scene)

    return { value: { isDrawn: true, requestId: 'theme' } }
  })

  await $.session.start(START)
  const ui = await $.ui.mount(PANE)
  expect((await ui.find({ key: 'phong' }))?.text).toContain('Đang dùng')
  await ui.press({ key: 'giang-sinh' })
  await ui.unmount()

  const again = await $.ui.mount(PANE)
  expect((await again.find({ key: 'giang-sinh' }))?.text).toContain('Đang dùng')
  expect((await again.find({ key: 'phong' }))?.text.includes('Đang dùng')).toBe(false)
  await again.unmount()

  await $.session.start(START)
  expect(scenes).toEqual(['phong', 'giang-sinh', 'giang-sinh'])
})

test('the right-click menu has one row, which names the theme in use and opens the pane', async ($, on) => {
  const opened: unknown[] = []
  const toasts: unknown[] = []
  mock.store(on)
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  enabledFor(on, 'user')
  on('theme.set', () => ({ value: { isDrawn: true, requestId: 'theme' } }))
  on('ui.toast', (_, e) => {
    toasts.push(e.text)

    return { value: undefined }
  })
  on('ui.open', (_, e) => {
    opened.push(e.id)

    return { value: opened.length === 1 ? { isPlaced: true } : { isPlaced: false, reason: 'no room' } }
  })

  await $.session.start(START)
  const ui = await $.ui.mount({ ...MENU, props: {} })
  expect((await ui.findAll({ type: 'Button' })).map(({ text }) => text)).toEqual(['Đổi theme… Đang dùng: Lá phong Torii'])
  await ui.press({ key: 'themes' })
  expect(toasts).toEqual([])
  await ui.press({ key: 'themes' })
  expect(String(toasts[0])).toContain('no room')
  await ui.unmount()
  expect(opened).toEqual(['themes', 'themes'])
})

test('a theme picked in another session is followed, once', async ($, on) => {
  const scenes: unknown[] = []
  const clock = mock.clock(on)
  let saved = 'phong'
  on('store.get', () => ({ value: saved }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  enabledFor(on, 'user')
  on('theme.set', (_, e) => {
    scenes.push(e.backdrop && 'scene' in e.backdrop && e.backdrop.scene)

    return { value: { isDrawn: true, requestId: 'theme' } }
  })

  await $.session.start(START)
  await clock.advance(2000)
  expect(scenes).toEqual(['phong'])

  saved = 'giang-sinh'
  await clock.advance(6000)
  expect(scenes).toEqual(['phong', 'giang-sinh'])

  const ui = await $.ui.mount(PANE)
  expect((await ui.find({ key: 'giang-sinh' }))?.text).toContain('Đang dùng')
  await ui.unmount()

  saved = 'default'
  await clock.advance(2000)
  expect(scenes).toEqual(['phong', 'giang-sinh', undefined])
})

test('the default button paints the stock colors with no scene, and the next session does too', async ($, on) => {
  const sets: ThemeSetArgs[] = []
  mock.store(on)
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  enabledFor(on, 'user')
  on('theme.set', (_, e) => {
    sets.push(e)

    return { value: { isDrawn: true, requestId: 'theme' } }
  })

  await $.session.start(START)
  const ui = await $.ui.mount(PANE)
  await ui.press({ key: 'default' })
  await ui.unmount()
  await $.session.start(START)
  expect(sets.slice(1)).toEqual([STOCK, STOCK])
  expect(checkColors(STOCK.colors)).toEqual([])

  const again = await $.ui.mount(PANE)
  expect((await again.find({ key: 'default' }))?.text).toContain('Đang dùng')
  expect((await again.find({ key: 'phong' }))?.text.includes('Đang dùng')).toBe(false)
  await again.press({ key: 'phong' })
  await again.unmount()
  expect(sets[3]?.colors?.label).toBe('Lá phong Torii')
})

for (const source of ['local', 'project'] as const) {
  test(`enabled for one repo only (${source}), it sets no theme, adds no rows and says why`, async ($, on) => {
    const sets: unknown[] = []
    const shown: unknown[] = []
    const clock = mock.clock(on)
    mock.store(on)
    enabledFor(on, source)
    on('session.start', (_, e) => ({ cwd: e.cwd }))
    on('ui.status', (_, e) => {
      shown.push(e.text)

      return { value: undefined }
    })
    on('theme.set', (_, e) => {
      sets.push(e)

      return { value: { isDrawn: true, requestId: 'theme' } }
    })

    await $.session.start(START)
    await clock.advance(4000)
    const ui = await $.ui.mount({ ...MENU, props: {} })
    expect(await ui.find({ type: 'Button' })).toBeUndefined()
    await ui.unmount()

    expect(sets).toEqual([])
    expect(String(shown[0])).toContain('--scope user')
  })
}

test('a terminal draws no theme, so it gets none and no status line', async ($, on) => {
  const calls: string[] = []
  mock.store(on)
  enabledFor(on, 'user')
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('ui.status', () => {
    calls.push('status')

    return { value: undefined }
  })
  on('theme.set', () => {
    calls.push('theme')

    return { value: { isDrawn: false, reason: 'no client' } }
  })

  await $.session.start({ ...START, surface: 'terminal' })

  expect(calls).toEqual([])
})

test('a link, a selection or code gets no theme rows', async ($, on) => {
  mock.store(on)
  enabledFor(on, 'user')
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('theme.set', () => ({ value: { isDrawn: true, requestId: 'theme' } }))
  await $.session.start(START)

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
  const clock = mock.clock(on)
  const fail = () => {
    throw new Error('locked')
  }
  on('store.get', fail)
  on('store.set', fail)
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  enabledFor(on, 'user')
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
  const ui = await $.ui.mount(PANE)
  await ui.press({ key: 'giang-sinh' })
  await ui.unmount()
  await clock.advance(4000)

  expect(scenes).toEqual(['phong', 'giang-sinh'])
  expect(toasts.length).toBe(1)
})
