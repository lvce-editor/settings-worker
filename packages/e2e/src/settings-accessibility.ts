import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'settings-accessibility'

// This scenario still targets the legacy settings search input and tab markup.
export const skip = 1

export const test: Test = async ({ expect, Locator, SettingsView }) => {
  // arrange

  // act
  await SettingsView.show()

  // assert
  const settingsInput = Locator('.SetingsSearchInput')
  await expect(settingsInput).toHaveAttribute('placeholder', 'Search Settings')
  // TODO should input it have type search? probably
  const settingsTabs = Locator('.SettingsTabs')
  await expect(settingsTabs).toHaveAttribute('role', 'tablist')
  const tabTextEditor = Locator('.SettingsTab[name="text-editor"]')
  await expect(tabTextEditor).toHaveAttribute('role', 'tab')

  // TODO test clear button accessibility
  // TODO test badge accesibility, it should have aria-live polite
}
