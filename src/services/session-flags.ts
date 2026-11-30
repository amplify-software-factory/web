// One-per-tab flags in sessionStorage: set once, forgotten when the tab closes.
export function readSessionFlag(key: string): boolean {
  return Boolean(sessionStorage.getItem(key))
}

export function writeSessionFlag(key: string): void {
  sessionStorage.setItem(key, '1')
}
