import { zodResolver } from '@hookform/resolvers/zod'
import { Checkbox } from 'components/ui/Checkbox'
import { Input } from 'components/ui/Input'
import { PasswordInput } from 'components/ui/PasswordInput'
import { Select } from 'components/ui/Select'
import { Textarea } from 'components/ui/Textarea'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import 'providers/i18n-config'

const restingSchema = z.object({
  agree: z.boolean(),
  bio: z.string(),
  category: z.string(),
  email: z.string(),
  password: z.string(),
})
type RestingFormData = z.infer<typeof restingSchema>

const errorSchema = z.object({
  agree: z.boolean().refine((value) => value, { message: 'auth.signUp.termsRequired' }),
  email: z.email('auth.common.emailInvalid'),
})
type ErrorFormData = z.infer<typeof errorSchema>

const CATEGORY_OPTIONS = [
  { label: 'Question', value: 'question' },
  { label: 'Solution', value: 'solution' },
] as const

export function FormControlsDemo() {
  const resting = useForm<RestingFormData>({
    defaultValues: { agree: true, bio: '', category: 'question', email: '', password: '' },
    resolver: zodResolver(restingSchema),
  })

  const invalid = useForm<ErrorFormData>({
    defaultValues: { agree: false, email: 'not-an-email' },
    mode: 'all',
    resolver: zodResolver(errorSchema),
  })

  void invalid.trigger()

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <div className="flex flex-col gap-4">
        <Input
          control={resting.control}
          hint="auth.common.emailInvalid"
          label="Email"
          labelHint="common.optional"
          name="email"
          placeholder="you@example.com"
        />
        <PasswordInput
          control={resting.control}
          label="Password"
          name="password"
          placeholder="••••••••"
        />
        <Select
          control={resting.control}
          label="Post kind"
          name="category"
          options={CATEGORY_OPTIONS}
        />
        <Textarea
          control={resting.control}
          label="Bio"
          name="bio"
          placeholder="A sentence about you."
        />
        <Checkbox control={resting.control} label="I agree to the Terms" name="agree" />
        <Input
          control={resting.control}
          disabled
          label="Disabled field"
          name="email"
          placeholder="Unavailable"
        />
      </div>

      <div className="flex flex-col gap-4">
        <Input control={invalid.control} label="Email (error state)" name="email" />
        <Checkbox control={invalid.control} label="Consent (error state)" name="agree" />
      </div>
    </div>
  )
}
