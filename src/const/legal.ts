import type { LegalDocumentType } from 'api/legal-api'

// The documents a new account accepts at sign-up, in the order they are recorded.
export const SIGN_UP_LEGAL_DOCUMENTS: readonly LegalDocumentType[] = [
  'TERMS_OF_USE',
  'PRIVACY_POLICY',
]
