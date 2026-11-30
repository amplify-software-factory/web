import { Button } from 'components/ui/Button'
import { useNavOrganization } from 'hooks/useNavOrganization'
import { useSignOut } from 'hooks/useSignOut'
import { Providers } from 'providers/Providers'
import { Dialog as DialogPrimitive } from 'radix-ui'
import 'providers/i18n-config'
import { useTranslation } from 'react-i18next'

function SuspendedNoticeInner() {
  const { t } = useTranslation()
  const organization = useNavOrganization()
  const signOut = useSignOut()
  if (organization?.membershipStatus !== 'SUSPENDED') {
    return null
  }
  // NOTE: no way to close it: a suspended member keeps a read-only session only until the session check ends it.
  return (
    <DialogPrimitive.Root open>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="bg-background/90 fixed inset-0 z-(--z-overlay)" />
        <DialogPrimitive.Content
          className="border-border bg-card shadow-pop fixed inset-x-4 top-1/2 z-(--z-overlay) mx-auto flex max-w-md -translate-y-1/2 flex-col gap-4 rounded-2xl border p-6"
          onEscapeKeyDown={(event) => event.preventDefault()}
          onInteractOutside={(event) => event.preventDefault()}
        >
          <DialogPrimitive.Title className="font-heading text-heading">
            {t('shell.suspended.title')}
          </DialogPrimitive.Title>
          <DialogPrimitive.Description className="text-body-sm text-muted-foreground">
            {t('shell.suspended.description', { organization: organization.name })}
          </DialogPrimitive.Description>
          <div className="flex justify-end">
            <Button
              loading={!signOut.isIdle}
              onClick={() => signOut.mutate()}
              size="sm"
              type="button"
            >
              {t('shell.logOut')}
            </Button>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

// Its own island, like the rest of the shell; shares the organization read with the sidebar through the query cache.
export function SuspendedNotice() {
  return (
    <Providers>
      <SuspendedNoticeInner />
    </Providers>
  )
}
