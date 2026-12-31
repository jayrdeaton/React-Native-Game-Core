// A phone or tablet is always touch: true. The one native exception is an iOS app running on a Mac, a computer
// with a keyboard and mouse like the ones useIsTouchPrimaryDevice.web.ts finds. Only native code can tell it from
// an iPad, so @tastic/input's module (TasticInput) reports it, read here off Expo's own registry by name: core
// has no native code, and @tastic/input depends on core, not the other way round. An app without that module
// reads as touch on a Mac too.
export function useIsTouchPrimaryDevice(): boolean {
  const modules = (globalThis as { expo?: { modules?: { TasticInput?: { isMac?: boolean } } } }).expo?.modules
  return modules?.TasticInput?.isMac !== true
}
