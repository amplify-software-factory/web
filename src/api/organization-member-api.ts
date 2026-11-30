import { throwError } from 'api/backend-error'
import { generateClient } from 'aws-amplify/data'
import type { Schema } from 'schema-types/client-schema'
import type {
  ORGANIZATION_MEMBER_ACTIONS,
  OrganizationAuthority,
  OrganizationMembershipStatus,
} from 'schema-types/enum-values'
import { getAssetUrl } from 'utils/assets/getAssetUrl'

const client = generateClient<Schema>()

export interface OrganizationMember {
  authority: OrganizationAuthority | null
  email: string | null
  fullName: string
  imageUrl: string | null
  membershipStatus: OrganizationMembershipStatus | null
  roleId: string | null
  roleName: string | null
  userId: string
}

export async function listOrganizationMembers(
  organizationId: string,
): Promise<OrganizationMember[]> {
  const { data, errors } = await client.queries.listOrganizationMembers({ organizationId })
  throwError(errors, 'listOrganizationMembers')
  return (data ?? []).flatMap((member) =>
    member?.userId
      ? [
          {
            authority: member.authority ?? null,
            email: member.email ?? null,
            fullName: member.fullName ?? '',
            imageUrl: getAssetUrl(member.profileImage?.uri),
            membershipStatus: member.membershipStatus ?? null,
            roleId: member.roleId ?? null,
            roleName: member.roleName ?? null,
            userId: member.userId,
          },
        ]
      : [],
  )
}

type MemberAction = (typeof ORGANIZATION_MEMBER_ACTIONS)[number]

export interface ManageOrganizationMemberInput {
  action: MemberAction
  organizationId: string
  roleId?: string
  userId: string
}

export async function manageOrganizationMember(
  input: ManageOrganizationMemberInput,
): Promise<void> {
  const { errors } = await client.mutations.manageOrganizationMember(input)
  throwError(errors, 'manageOrganizationMember')
}

// Creates the invitee's account and sends the Cognito invitation email; the membership starts INVITED.
export interface InviteOrganizationMemberInput {
  email: string
  fullName: string
  organizationId: string
  roleId: string
}

export async function inviteOrganizationMember(
  input: InviteOrganizationMemberInput,
): Promise<void> {
  const { errors } = await client.mutations.manageOrganization({
    action: 'INVITE_MEMBER',
    ...input,
  })
  throwError(errors, 'manageOrganization')
}
