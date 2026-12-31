export const useWindowDimensions = jest.fn(() => ({ width: 402, height: 874, scale: 3, fontScale: 1 }))
// The non-subscribing read (getOrientationSnapshot); a test sets it alongside useWindowDimensions.
export const Dimensions = { get: jest.fn(() => ({ width: 402, height: 874, scale: 3, fontScale: 1 })) }
export const Platform = { OS: 'ios' as const }

// Added for useBackgroundPause.test.tsx: an AppState whose 'change' listeners a test can fire by hand.
type AppStateListener = (state: string) => void
export const appStateListeners: Record<string, Set<AppStateListener>> = {}
export const AppState = {
  addEventListener: jest.fn((event: string, listener: AppStateListener) => {
    ;(appStateListeners[event] ??= new Set()).add(listener)
    return { remove: () => appStateListeners[event]?.delete(listener) }
  })
}
export const emitAppState = (state: string) => appStateListeners.change?.forEach((listener) => listener(state))
