import { z } from 'zod'

// The backend's rule (manage-account `profile-policy.ts`): E.164 once spaces are removed, or empty to clear it.
const E164 = /^\+[1-9]\d{6,14}$/
export const profileSettingsSchema = z.object({
  email: z.string(),
  fullName: z
    .string()
    .trim()
    .min(1, 'settings.profile.fullNameRequired')
    .max(50, 'settings.profile.fullNameTooLong'),
  jobTitle: z.string().trim().max(100, 'settings.profile.jobTitleTooLong'),
  language: z.enum(['en', 'zh-CN']),
  phone: z
    .string()
    .trim()
    .max(30, 'settings.profile.phoneTooLong')
    .refine(
      (value) => value === '' || E164.test(value.replace(/\s/g, '')),
      'settings.profile.phoneInvalid',
    ),
  theme: z.enum(['light', 'dark']),
})

export type ProfileSettingsFormData = z.infer<typeof profileSettingsSchema>
