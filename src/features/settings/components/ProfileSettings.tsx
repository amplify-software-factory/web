import { zodResolver } from '@hookform/resolvers/zod'
import type { UserProfile } from 'api/user-api'
import { Input } from 'components/ui/Input'
import { ProfilePhotoField } from 'features/settings/components/ProfilePhotoField'
import { ProfilePreferenceFields } from 'features/settings/components/ProfilePreferenceFields'
import { ProfileSettingsSkeleton } from 'features/settings/components/ProfileSettingsSkeleton'
import { SettingsAlert } from 'features/settings/components/SettingsAlert'
import { SettingsLoadError } from 'features/settings/components/SettingsLoadError'
import { SettingsSaveBar } from 'features/settings/components/SettingsSaveBar'
import { useSettingsProfile } from 'features/settings/hooks/useSettingsProfile'
import { useUpdateProfileSettings } from 'features/settings/hooks/useUpdateProfileSettings'
import {
  languageFromBackend,
  themeFromBackend,
} from 'features/settings/utils/profileSettingsMappers'
import {
  type ProfileSettingsFormData,
  profileSettingsSchema,
} from 'features/settings/utils/profileSettingsSchema'
import { useOrganizationAuthority } from 'hooks/useOrganizationAuthority'
import 'providers/i18n-config'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { readStoredLocale } from 'services/locale-preference'
import { readStoredTheme } from 'services/theme-preference'

export function ProfileSettings() {
  const { t } = useTranslation()
  const profile = useSettingsProfile()

  if (profile.isPending) {
    return <ProfileSettingsSkeleton />
  }

  if (profile.isError || !profile.data) {
    return (
      <SettingsLoadError
        message={t('settings.profile.loadError')}
        onRetry={() => profile.refetch()}
      />
    )
  }

  return <ProfileSettingsForm profile={profile.data} />
}

function toFormValues(profile: UserProfile): ProfileSettingsFormData {
  return {
    email: profile.email ?? '',
    fullName: profile.fullName ?? '',
    jobTitle: profile.jobTitle ?? '',
    language: languageFromBackend(profile.preferredLanguage, readStoredLocale()),
    phone: profile.phoneNumber ?? '',
    theme: themeFromBackend(profile.themeMode, readStoredTheme()),
  }
}

interface ProfileSettingsFormProps {
  profile: UserProfile
}

function ProfileSettingsForm({ profile }: ProfileSettingsFormProps) {
  const { t } = useTranslation()
  const form = useForm<ProfileSettingsFormData>({
    defaultValues: toFormValues(profile),
    resolver: zodResolver(profileSettingsSchema),
  })
  const { control, formState, handleSubmit, reset } = form
  const authority = useOrganizationAuthority()
  const canManageMembers = authority.data === 'ADMIN' || authority.data === 'OWNER'
  const save = useUpdateProfileSettings(form)

  return (
    <form
      className="flex flex-col gap-6"
      noValidate
      onSubmit={handleSubmit((values) => save.mutate({ dirty: formState.dirtyFields, values }))}
    >
      <ProfilePhotoField
        name={profile.fullName || profile.email || ''}
        profileImageUri={profile.profileImage?.uri}
      />
      <div className="grid gap-5 md:grid-cols-2">
        <Input
          control={control}
          counterMax={50}
          label={t('settings.profile.fullName')}
          name="fullName"
        />
        <Input
          control={control}
          disabled
          hint={
            canManageMembers
              ? 'settings.profile.emailHintAdmin'
              : 'settings.profile.emailHintMember'
          }
          label={t('settings.profile.email')}
          name="email"
        />
        <Input
          control={control}
          counterMax={100}
          label={t('settings.profile.jobTitle')}
          name="jobTitle"
        />
        <Input
          autoComplete="tel"
          control={control}
          hint={t('settings.profile.phoneHint')}
          inputMode="tel"
          label={t('settings.profile.phone')}
          name="phone"
          placeholder="+86 138 0013 8000"
        />
      </div>

      <ProfilePreferenceFields control={control} />

      {save.isError ? <SettingsAlert>{t('settings.profile.saveError')}</SettingsAlert> : null}

      {formState.isDirty ? (
        <SettingsSaveBar onDiscard={() => reset()} saving={save.isPending} />
      ) : null}
    </form>
  )
}
