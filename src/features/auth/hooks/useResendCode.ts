import { useMutation } from '@tanstack/react-query'
import { createAttemptLockout } from 'features/auth/utils/createAttemptLockout'
import { useCountdown } from 'hooks/useCountdown'
import { useState } from 'react'

const RESEND_COOLDOWN_MS = 60_000
const MAX_RESENDS = 5

interface UseResendCodeProps {
  // One key per flow, so one flow's resends do not block another's.
  lockoutKey: string
  onSent?: () => void
  send: () => Promise<void>
}

// Sends a code again after a cooldown, and stops after too many resends. The caller reads `error` to show a
// failed send.
export function useResendCode({ lockoutKey, onSent, send }: UseResendCodeProps) {
  const [lockout] = useState(() => createAttemptLockout(lockoutKey))
  const [cooldownUntil, setCooldownUntil] = useState<number | null>(null)
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: () => {
      lockout.recordAttempt(MAX_RESENDS, RESEND_COOLDOWN_MS)
      setCooldownUntil(lockout.status().lockedUntil ?? Date.now() + RESEND_COOLDOWN_MS)
      onSent?.()
    },
  })

  const secondsLeft = useCountdown(cooldownUntil)

  return {
    error: mutation.error,
    pending: mutation.isPending,
    resend: () => mutation.mutate(),
    secondsLeft,
  }
}
