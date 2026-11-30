import { throwError } from 'api/backend-error'
import { getCurrentUser } from 'aws-amplify/auth'
import { generateClient } from 'aws-amplify/data'
import { QUERY_KEY } from 'const/query-keys'
import { queryClient } from 'providers/query-client-config'
import type { Schema } from 'schema-types/client-schema'
import type { ThemeMode } from 'schema-types/enum-values'
import { logger } from 'services/logger'

type User = Schema['User']['type']

interface EnsureUserRecordResult {
  organizationId: string | null
  userCreated: boolean
  userId: string | null
}

const client = generateClient<Schema>()

export async function ensureUserRecord(): Promise<EnsureUserRecordResult | null> {
  const { data, errors } = await client.mutations.ensureUserRecord({})
  throwError(errors, 'ensureUserRecord')
  if (!data) {
    return null
  }
  if (data.userCreated === null || data.userCreated === undefined) {
    logger.warn('ensureUserRecord returned no userCreated flag; treating as existing')
  }
  return {
    organizationId: data.organizationId ?? null,
    userCreated: data.userCreated ?? false,
    userId: data.userId ?? null,
  }
}

export async function getSignedInUserId(): Promise<string> {
  const { userId } = await getCurrentUser()
  return userId
}

export interface ProfileFieldsInput {
  clearProfileImage?: boolean
  fullName?: string
  jobTitle?: string
  notificationPreferences?: NotificationPreferencesValue
  phoneNumber?: string
  preferredLanguage?: string
  profileImageKey?: string
  profileImageSizeBytes?: number
  themeMode?: ThemeMode
}

export type NotificationPreferencesValue = NonNullable<User['notificationPreferences']>

const NOTIFICATION_PREFERENCES_SELECTION_SET = ['notificationPreferences.*'] as const

// The stored notification choices. `updateProfile` replaces the whole object, so send every field.
export async function getNotificationPreferences(): Promise<NotificationPreferencesValue | null> {
  const userId = await getSignedInUserId()
  const result = await client.models.User.get(
    { id: userId },
    { selectionSet: NOTIFICATION_PREFERENCES_SELECTION_SET },
  )
  const { data, errors } = result as unknown as {
    data: { notificationPreferences?: NotificationPreferencesValue | null } | null
    errors: unknown[] | null | undefined
  }
  throwError(errors, 'getNotificationPreferences')
  return data?.notificationPreferences ?? null
}

// WARNING: a custom-type field must be `field.*`. A bare name is refused at runtime ("must declare a
// wildcard (*) or a field of custom type …"), and `tsc` cannot catch it, because `User`'s selection-set
// type collapses to `any` (see `UserProfile`). Add a field only when a component renders it.
const USER_PROFILE_SELECTION_SET = [
  'email',
  'fullName',
  'jobTitle',
  'phoneNumber',
  'preferredLanguage',
  'profileImage.*',
  'themeMode',
] as const

// WARNING: hand-written on purpose, an exception to universal §3.4. `User`'s relationship graph pushes the
// selection-set overload past TypeScript's instantiation depth, and the derived type silently collapses to `{
// readonly [x: string]: any }[]`.
export type UserProfile = Pick<
  User,
  | 'email'
  | 'fullName'
  | 'jobTitle'
  | 'phoneNumber'
  | 'preferredLanguage'
  | 'profileImage'
  | 'themeMode'
>

export async function getUserProfile(): Promise<UserProfile | null> {
  const userId = await getSignedInUserId()
  const result = await client.models.User.get(
    { id: userId },
    { selectionSet: USER_PROFILE_SELECTION_SET },
  )
  const { data, errors } = result as unknown as {
    data: UserProfile | null
    errors: unknown[] | null | undefined
  }
  throwError(errors, 'getUserProfile')
  return data ?? null
}

export async function updateProfile(input: ProfileFieldsInput): Promise<void> {
  const { errors } = await client.mutations.updateProfile(input)
  throwError(errors, 'updateProfile')
}

const NAV_IDENTITY_SELECTION_SET = [
  'fullName',
  'profileImage.*',
  'unreadNotificationCount',
] as const

// The header identity and the settings account card start together and share one request through the query cache
// (`staleTime: 0` keeps every later call fresh; the query that asked does the retrying).
export async function getNavIdentity(): Promise<NavIdentity | null> {
  return queryClient.query({
    queryFn: requestNavIdentity,
    queryKey: QUERY_KEY.USER_NAV_RECORD,
    retry: false,
    staleTime: 0,
  })
}

// `loginId` is the email the user signed in with, read from the stored session: the `User` row has no email.
async function requestNavIdentity(): Promise<NavIdentity | null> {
  const { signInDetails, userId } = await getCurrentUser()
  const result = await client.models.User.get(
    { id: userId },
    { selectionSet: NAV_IDENTITY_SELECTION_SET },
  )
  const { data, errors } = result as unknown as {
    data: Omit<NavIdentity, 'loginId'> | null
    errors: unknown[] | null | undefined
  }
  throwError(errors, 'getNavIdentity')
  return data ? { ...data, loginId: signInDetails?.loginId ?? null } : null
}

export type NavIdentity = Pick<User, 'fullName' | 'profileImage' | 'unreadNotificationCount'> & {
  loginId: string | null
}
