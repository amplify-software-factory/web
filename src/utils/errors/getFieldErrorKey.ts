import type { FieldError } from 'react-hook-form'

export function getFieldErrorKey(error: FieldError | undefined): string | undefined {
  if (!error) {
    return undefined
  }
  return error.message || 'common.fieldInvalid'
}
