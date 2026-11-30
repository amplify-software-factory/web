import type { ProfileFieldsInput } from 'api/user-api'
import { languageToBackend, themeToBackend } from 'features/settings/utils/profileSettingsMappers'
import type { ProfileSettingsFormData } from 'features/settings/utils/profileSettingsSchema'

// The fields the person changed since the last save, so only those are sent.
export type DirtyFields = Partial<Record<keyof ProfileSettingsFormData, boolean>>

export function toProfileInput(
  values: ProfileSettingsFormData,
  dirty: DirtyFields,
): ProfileFieldsInput {
  const input: ProfileFieldsInput = {}
  if (dirty.fullName) {
    input.fullName = values.fullName
  }
  if (dirty.jobTitle) {
    input.jobTitle = values.jobTitle
  }
  if (dirty.phone) {
    input.phoneNumber = values.phone
  }
  if (dirty.language) {
    input.preferredLanguage = languageToBackend(values.language)
  }
  if (dirty.theme) {
    input.themeMode = themeToBackend(values.theme)
  }
  return input
}
