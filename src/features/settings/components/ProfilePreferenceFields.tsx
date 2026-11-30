import { MoonIcon } from 'components/icons/MoonIcon'
import { SunIcon } from 'components/icons/SunIcon'
import { Label } from 'components/ui/Label'
import { SegmentedControl } from 'components/ui/SegmentedControl'
import type { ProfileSettingsFormData } from 'features/settings/utils/profileSettingsSchema'
import { useId } from 'react'
import { type Control, Controller } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

interface ProfilePreferenceFieldsProps {
  control: Control<ProfileSettingsFormData>
}

// Language and appearance: the two preferences that are stored on the account and applied on save.
export function ProfilePreferenceFields({ control }: ProfilePreferenceFieldsProps) {
  const { t } = useTranslation()
  const languageLabelId = useId()
  const themeLabelId = useId()

  return (
    <div className="border-border grid gap-5 border-t pt-5 md:grid-cols-2">
      <Controller
        control={control}
        name="language"
        render={({ field }) => (
          <div className="flex flex-col gap-1.5">
            <Label id={languageLabelId}>{t('settings.profile.language')}</Label>
            <SegmentedControl
              labelledBy={languageLabelId}
              onChange={field.onChange}
              options={[
                { label: t('settings.profile.languageEnglish'), value: 'en' },
                { label: t('settings.profile.languageChinese'), value: 'zh-CN' },
              ]}
              value={field.value}
            />
          </div>
        )}
      />
      <Controller
        control={control}
        name="theme"
        render={({ field }) => {
          const dark = field.value === 'dark'
          const ThemeIcon = dark ? MoonIcon : SunIcon
          return (
            <div className="flex flex-col gap-1.5">
              <Label id={themeLabelId}>{t('settings.profile.appearance')}</Label>
              <div>
                <button
                  aria-labelledby={themeLabelId}
                  className="focus-ring border-border-strong bg-card text-body hover:bg-secondary inline-flex h-9 items-center gap-2 rounded-lg border px-3 transition-colors"
                  onClick={() => field.onChange(dark ? 'light' : 'dark')}
                  type="button"
                >
                  <ThemeIcon className="size-4" />
                  {dark
                    ? t('settings.profile.appearanceDark')
                    : t('settings.profile.appearanceLight')}
                </button>
              </div>
            </div>
          )
        }}
      />
    </div>
  )
}
