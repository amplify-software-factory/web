import { parseWebsiteHost } from 'utils/url/parseWebsiteHost'
import { z } from 'zod'

// Nothing is required: an empty field is valid, a filled website must name a usable host.
export const profileSchema = z.object({
  companyName: z.string(),
  websiteUrl: z
    .string()
    .refine((value) => value.trim() === '' || parseWebsiteHost(value) !== null, {
      message: 'onboardingProfile.website.invalid',
    }),
})

export type ProfileFormData = z.infer<typeof profileSchema>
