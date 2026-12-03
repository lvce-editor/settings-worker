import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'settings-applications-link-protection'

// Requires desktop application preferences to populate the Applications tab.
export const skip = 1

export const test: Test = async ({ expect, Locator, SettingsView }) => {
  // arrange
  await SettingsView.show()

  // act
  await SettingsView.selectTab('applications')
  await SettingsView.handleInput('link protection')

  // assert
  const settingsItems = Locator('.SettingsItem')
  await expect(settingsItems).toHaveCount(1)

  const heading = settingsItems.locator('h3')
  await expect(heading).toHaveText('Link Protection')

  const checkbox = settingsItems.locator('input[type="checkbox"]')
  await expect(checkbox).toBeVisible()
  await expect(checkbox).toHaveAttribute('type', 'checkbox')
  await expect(checkbox).toHaveJSProperty('checked', true)
}
