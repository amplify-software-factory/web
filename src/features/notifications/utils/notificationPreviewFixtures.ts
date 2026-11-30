import { ROUTE } from 'const/routes'
// TODO: static placeholder data until the backend read exists. The five kinds are samples (the five toggles the
// backend stores); a product replaces them with its own kinds and targets.
export type NotificationKind = 'approval' | 'assigned' | 'agentRun' | 'inquiry' | 'digest'

export interface NotificationPreview {
  createdAt: string
  href: string
  id: string
  kind: NotificationKind
  read: boolean
  // What the notification concerns, shown after its kind.
  subject: string
  title: string
}

// Newest first.
const ago = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString()
export const NOTIFICATION_PREVIEWS: NotificationPreview[] = [
  {
    createdAt: ago(31),
    href: ROUTE.SETTINGS_ROLES,
    id: 'sample-approval',
    kind: 'approval',
    read: false,
    subject: 'Roles & access levels',
    title: 'Sample: a new role is waiting for your approval',
  },
  {
    createdAt: ago(120),
    href: ROUTE.SETTINGS_MEMBERS,
    id: 'sample-assigned',
    kind: 'assigned',
    read: false,
    subject: 'Team members',
    title: 'Sample: a teammate asked you to review the member list',
  },
  {
    createdAt: ago(1440),
    href: ROUTE.HOME,
    id: 'sample-run',
    kind: 'agentRun',
    read: true,
    subject: 'Home',
    title: 'Sample: a job you started has finished',
  },
  {
    createdAt: ago(2880),
    href: ROUTE.SETTINGS_PROFILE,
    id: 'sample-inquiry',
    kind: 'inquiry',
    read: true,
    subject: 'Profile',
    title: 'Sample: someone outside your organization sent a question',
  },
  {
    createdAt: ago(10080),
    href: ROUTE.HOME,
    id: 'sample-digest',
    kind: 'digest',
    read: true,
    subject: 'This week',
    title: 'Sample: your weekly digest is ready',
  },
]

export const NOTIFICATION_KIND_LABEL: Record<NotificationKind, string> = {
  agentRun: 'Run finished',
  approval: 'Approval waiting',
  assigned: 'Task assigned',
  digest: 'Weekly digest',
  inquiry: 'New inquiry',
}

export const NOTIFICATIONS_COPY = {
  description: 'Approvals, assignments, finished runs, inquiries and the weekly digest.',
  emptyDescription: 'Approvals, assignments and finished runs show up here.',
  emptyTitle: 'No notifications yet',
  subtitle: 'Your latest activity',
  title: 'Notifications',
  unreadLabel: 'Unread',
} as const
