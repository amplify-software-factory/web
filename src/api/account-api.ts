import { recordLegalAcceptance } from 'api/legal-api'
import { createOnboardingOrganization } from 'api/organization-onboarding-api'
import { ensureUserRecord } from 'api/user-api'
import { legalConfig } from 'config/legal-config'
import { SIGN_UP_LEGAL_DOCUMENTS } from 'const/legal'
import { logger } from 'services/logger'

export interface AccountProvisioning {
  consentRecorded: readonly string[]
  consentUnavailable: boolean
  userId: string
}

async function recordSignUpConsent(): Promise<Omit<AccountProvisioning, 'userId'>> {
  const recorded: string[] = []
  let unavailable = false

  for (const documentType of SIGN_UP_LEGAL_DOCUMENTS) {
    const document = legalConfig[documentType]
    if (!document) {
      unavailable = true
      logger.warn('legal acceptance skipped: no authored version', { documentType })
      continue
    }
    try {
      await recordLegalAcceptance({
        contentHash: document.contentHash,
        documentType,
        version: document.version,
      })
      recorded.push(documentType)
    } catch {
      logger.error('legal acceptance failed', { documentType })
    }
  }

  return { consentRecorded: recorded, consentUnavailable: unavailable }
}

export async function ensureAccountProvisioned(): Promise<AccountProvisioning> {
  const ensured = await ensureUserRecord()
  if (!ensured?.userId) {
    throw new Error('ensureUserRecord returned no user id')
  }

  const { organizationId, userCreated, userId } = ensured
  if (!organizationId && userCreated) {
    await ensureOrganization()
  }
  const consent = userCreated
    ? await recordSignUpConsent()
    : { consentRecorded: [] as const, consentUnavailable: false }

  return { ...consent, userId }
}

// A brand-new account (its user row created by this call) gets its organization here, so sign-up lands in a usable
// account. Anyone else without one (removed, their organization deleted, a sign-up that stopped early) chooses on the
// no-organization screen: create one, or wait for an invitation. A failure is safe: that screen offers the same.
async function ensureOrganization(): Promise<void> {
  try {
    await createOnboardingOrganization()
  } catch {
    logger.error('organization provisioning failed after sign-in')
  }
}
