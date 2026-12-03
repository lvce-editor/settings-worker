import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { Preferences } from '../Preferences/Preferences.ts'

export const getPreferences = async (): Promise<Preferences> => {
  try {
    return await RendererWorker.getAllPreferences()
  } catch {
    return {}
  }
}
