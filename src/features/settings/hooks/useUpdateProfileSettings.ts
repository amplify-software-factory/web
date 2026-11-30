import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateProfile } from 'api/user-api'
import { QUERY_KEY_ROOT } from 'const/query-keys'
import { type DirtyFields, toProfileInput } from 'features/settings/utils/profileSettingsInput'
import type { ProfileSettingsFormData } from 'features/settings/utils/profileSettingsSchema'
import type { UseFormReturn } from 'react-hook-form'
import { applyLocale } from 'services/locale-preference'
import { applyTheme, writeStoredTheme } from 'services/theme-preference'

interface ProfileSettingsUpdate {
  dirty: DirtyFields
  values: ProfileSettingsFormData
}

export function useUpdateProfileSettings(form: UseFormReturn<ProfileSettingsFormData>) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ dirty, values }: ProfileSettingsUpdate) => {
      const input = toProfileInput(values, dirty)
      if (Object.keys(input).length > 0) {
        await updateProfile(input)
      }
      return { dirty, values }
    },
    onError: () => {
      form.reset()
    },
    onSuccess: async ({ dirty, values }) => {
      if (dirty.language) {
        applyLocale(values.language)
      }
      if (dirty.theme) {
        applyTheme(document.documentElement, values.theme)
        writeStoredTheme(values.theme)
      }
      form.reset(values)
      await queryClient.invalidateQueries({ queryKey: QUERY_KEY_ROOT.USER })
    },
  })
}
