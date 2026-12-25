export function useCookiePreferences() {
  const externalImages = useState<boolean | null>('external-images', () => null)
  const settingsOpen = useState('cookie-settings', () => false)
  return { externalImages, settingsOpen }
}
