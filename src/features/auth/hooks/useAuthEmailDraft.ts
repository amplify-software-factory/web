import { useEffect, useRef } from 'react'
import { readAuthEmailDraft, writeAuthEmailDraft } from 'services/auth-email-draft'

const WRITE_DELAY_MS = 600
const MAX_EMAIL_LENGTH = 254

// `?email=` from a link in an email (the invitation's Accept button) wins over the stored draft.
function readLinkedEmail(): string | null {
  const email = new URLSearchParams(window.location.search).get('email')?.trim() ?? ''
  return email.includes('@') && email.length <= MAX_EMAIL_LENGTH ? email : null
}

interface UseAuthEmailDraftProps {
  email: string
  onRestore: (email: string) => void
}

export function useAuthEmailDraft({ email, onRestore }: UseAuthEmailDraftProps): void {
  const emailRef = useRef(email)
  const onRestoreRef = useRef(onRestore)

  emailRef.current = email
  onRestoreRef.current = onRestore

  useEffect(() => {
    if (emailRef.current.length > 0) {
      return
    }

    const restored = readLinkedEmail() ?? readAuthEmailDraft()
    if (restored) {
      onRestoreRef.current(restored)
    }
  }, [])

  useEffect(() => {
    if (email.length === 0) {
      return
    }

    const timer = setTimeout(() => {
      writeAuthEmailDraft(email)
    }, WRITE_DELAY_MS)

    return () => {
      clearTimeout(timer)
    }
  }, [email])

  useEffect(() => {
    return () => {
      writeAuthEmailDraft(emailRef.current)
    }
  }, [])
}
