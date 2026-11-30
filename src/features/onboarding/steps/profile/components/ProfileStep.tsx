import { zodResolver } from '@hookform/resolvers/zod'
import { Input } from 'components/ui/Input'
import { useStepAutosave } from 'features/onboarding/hooks/useStepAutosave'
import {
  type ProfileFormData,
  profileSchema,
} from 'features/onboarding/steps/profile/utils/profileSchema'
import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import 'providers/i18n-config'

interface ProfileStepProps {
  defaultValues: ProfileFormData
  formId: string
  // Read when the form validates: a saved name cannot be removed, so a blank one is refused then.
  hasSavedName: () => boolean
  onChange: (values: ProfileFormData, changedField?: string) => void
  onContinue: () => void
}

export function ProfileStep({
  defaultValues,
  formId,
  hasSavedName,
  onChange,
  onContinue,
}: ProfileStepProps) {
  const { t } = useTranslation()
  const hasSavedNameRef = useRef(hasSavedName)
  hasSavedNameRef.current = hasSavedName
  const [schema] = useState(() =>
    profileSchema.refine(
      (values) => values.companyName.trim() !== '' || !hasSavedNameRef.current(),
      { message: 'onboardingProfile.name.cannotRemove', path: ['companyName'] },
    ),
  )
  const form = useForm<ProfileFormData>({
    defaultValues,
    mode: 'onBlur',
    resolver: zodResolver(schema),
  })
  const { control, handleSubmit } = form
  useStepAutosave(form, onChange)
  return (
    <form
      className="flex flex-col gap-4"
      id={formId}
      noValidate
      onSubmit={handleSubmit(onContinue)}
    >
      <div className="rounded-card border-border bg-card shadow-card grid gap-x-4 gap-y-1 border p-5 sm:grid-cols-2">
        <Input
          autoComplete="organization"
          control={control}
          label={t('onboardingProfile.name.label')}
          name="companyName"
          placeholder={t('onboardingProfile.name.placeholder')}
        />
        <Input
          autoComplete="url"
          control={control}
          inputMode="url"
          label={t('onboardingProfile.website.label')}
          name="websiteUrl"
          placeholder={t('onboardingProfile.website.placeholder')}
        />
      </div>
    </form>
  )
}
