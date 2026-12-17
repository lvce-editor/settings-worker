import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'settings-select-window'

export const test: Test = async ({ expect, Locator, SettingsView }) => {
  // arrange
  await SettingsView.show()

  // act
  await SettingsView.selectTab('window')

  // assert
  const heading = Locator('.SettingsContentHeading')
  await expect(heading).toHaveText('Window')
}
