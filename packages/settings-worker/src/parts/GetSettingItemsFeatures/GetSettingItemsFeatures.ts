import type { SettingItem } from '../SettingItem/SettingItem.ts'
import * as InputName from '../InputName/InputName.ts'
import * as SettingItemType from '../SettingItemType/SettingItemType.ts'
import * as SettingStrings from '../SettingStrings/SettingStrings.ts'

export const getSettingItemsFeatures = (): readonly SettingItem[] => {
  return [
    {
      category: InputName.FeaturesTab,
      description: SettingStrings.autoSaveDescription(),
      heading: SettingStrings.autoSave(),
      id: 'autoSave',
      type: SettingItemType.Boolean,
      value: 'true',
    },
    {
      category: InputName.FeaturesTab,
      description: SettingStrings.formatOnSaveDescription(),
      heading: SettingStrings.formatOnSave(),
      id: 'formatOnSave',
      type: SettingItemType.Boolean,
      value: 'false',
    },
    {
      category: InputName.FeaturesTab,
      description: SettingStrings.formatSettingsJsonDescription(),
      heading: SettingStrings.formatSettingsJson(),
      id: 'prettier.formatSettingsJson',
      type: SettingItemType.Boolean,
      value: 'true',
    },
    {
      category: InputName.TextEditorTab,
      description: SettingStrings.selectedTextOccurrenceMatchingDescription(),
      heading: SettingStrings.selectedTextOccurrenceMatching(),
      id: 'editor.selectedTextOccurrenceMatching',
      options: [
        { id: 'caseSensitive', label: 'caseSensitive' },
        { id: 'caseInsensitive', label: 'caseInsensitive' },
      ],
      type: SettingItemType.Enum,
      value: 'caseSensitive',
    },
  ]
}
