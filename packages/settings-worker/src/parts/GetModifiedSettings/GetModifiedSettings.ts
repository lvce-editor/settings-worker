import type { ModifiedSettings } from '../ModifiedSettings/ModifiedSettings.ts'
import type { Preferences } from '../Preferences/Preferences.ts'

export const getModifiedSettings = (preferences: Preferences): ModifiedSettings => {
  const modifiedSettings: Record<string, boolean> = Object.create(null)
  for (const key of Object.keys(preferences)) {
    modifiedSettings[key] = true
  }
  return modifiedSettings
}
