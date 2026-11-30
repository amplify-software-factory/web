import { throwError } from 'api/backend-error'
import { generateClient } from 'aws-amplify/data'
import type { Schema } from 'schema-types/client-schema'

export type LegalDocumentType = Schema['LegalDocumentType']['type']

export interface RecordLegalAcceptanceInput {
  contentHash: string
  documentType: LegalDocumentType
  locale?: string
  version: string
}

const client = generateClient<Schema>()

export async function recordLegalAcceptance(input: RecordLegalAcceptanceInput): Promise<void> {
  const { errors } = await client.mutations.recordLegalAcceptance(input)
  throwError(errors, 'recordLegalAcceptance')
}
