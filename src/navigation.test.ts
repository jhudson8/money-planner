import { describe, expect, it } from 'vitest'
import { TABS, tabFromHash } from './navigation'

describe('bookmarkable pages', () => {
  it('opens Home for the root URL and unknown hashes', () => {
    expect(tabFromHash('')).toBe('home')
    expect(tabFromHash('#')).toBe('home')
    expect(tabFromHash('#missing')).toBe('home')
  })

  it('resolves every page directly from its hash', () => {
    for (const page of TABS) expect(tabFromHash(`#${page.id}`)).toBe(page.id)
    expect(new Set(TABS.map((page) => page.id)).size).toBe(TABS.length)
  })

  it('preserves the retired sweep bookmark without restoring its tab', () => {
    expect(tabFromHash('#sweep')).toBe('plan')
    expect(TABS.some((page) => String(page.id) === 'sweep')).toBe(false)
  })
})
