import { z } from 'zod'
export const newMemberSchema = z.object({
  email: z.string().trim().pipe(z.email('settings.members.errors.emailInvalid')),
  fullName: z
    .string()
    .trim()
    .min(1, 'settings.members.errors.nameRequired')
    .max(50, 'settings.members.errors.nameTooLong'),
  roleId: z.string().min(1, 'settings.members.errors.roleRequired'),
})
export type NewMemberFormData = z.infer<typeof newMemberSchema>
