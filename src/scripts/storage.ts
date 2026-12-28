/** Saves a choice. Does nothing where storage is blocked, such as some private windows. */
export function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The choice still applies to this page.
  }
}
