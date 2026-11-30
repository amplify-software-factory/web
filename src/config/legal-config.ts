import type { LegalDocumentType } from 'api/legal-api'

export interface LegalDocumentVersion {
  contentHash: string
  version: string
}

// WARNING: a hand-kept copy — `pnpm config:pull` does not update it. `null` is load-bearing: a document with
// no version is skipped, because the append-only ledger can never correct a row claiming consent to a made-up
// version. WARNING: the hashes below are TEMPORARY placeholders until Terms and Privacy are authored; rows
// written against them are unverifiable.
export const legalConfig: Record<LegalDocumentType, LegalDocumentVersion | null> = {
  PRIVACY_POLICY: { contentHash: 'sha256:placeholder-privacy-1.0.0', version: '1.0.0' },
  TERMS_OF_USE: { contentHash: 'sha256:placeholder-terms-1.0.0', version: '1.0.0' },
}
