import { renderHook } from '@testing-library/react'

import { useIsTouchPrimaryDevice } from '../useIsTouchPrimaryDevice'

const globals = globalThis as { expo?: unknown }
const read = () => renderHook(() => useIsTouchPrimaryDevice()).result.current

describe('useIsTouchPrimaryDevice (native)', () => {
  afterEach(() => {
    delete globals.expo
  })

  it('is touch-primary on a phone or tablet', () => {
    globals.expo = { modules: { TasticInput: { isMac: false } } }
    expect(read()).toBe(true)
  })

  it("is touch-primary without @tastic/input's module", () => {
    expect(read()).toBe(true)
    globals.expo = { modules: {} }
    expect(read()).toBe(true)
  })

  it('is a computer in an iOS app running on a Mac', () => {
    globals.expo = { modules: { TasticInput: { isMac: true } } }
    expect(read()).toBe(false)
  })
})
