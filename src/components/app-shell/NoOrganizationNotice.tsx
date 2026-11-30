import { Button } from 'components/ui/Button'
import { useHasNoOrganization } from 'hooks/useNavOrganization'
import { useSignOut } from 'hooks/useSignOut'
import { Providers } from 'providers/Providers'
import { Dialog as DialogPrimitive } from 'radix-ui'
import { goToOnboarding } from 'services/navigation'
import 'providers/i18n-config'
import { useTranslation } from 'react-i18next'

// A signed-in account that belongs to no organization (removed, its organization deleted, or a sign-up that stopped
// early) has nothing to show, so it chooses: create an organization (onboarding creates it), or sign out and wait
// for an invitation. It cannot be closed; an invitation moves the account into that organization at its next sign-in.
function NoOrganizationNoticeInner() {
  const { t } = useTranslation()
  const hasNoOrganization = useHasNoOrganization()
  const signOut = useSignOut()
  if (!hasNoOrganization) {
    return null
  }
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
            {t('shell.noOrganization.title')}
          </DialogPrimitive.Title>
          <DialogPrimitive.Description className="text-body-sm text-muted-foreground">
            {t('shell.noOrganization.description')}
          </DialogPrimitive.Description>
          <div className="flex justify-end gap-2">
            <Button
              loading={!signOut.isIdle}
              onClick={() => signOut.mutate()}
              size="sm"
              type="button"
              variant="outline"
            >
              {t('shell.logOut')}
            </Button>
            <Button onClick={() => goToOnboarding()} size="sm" type="button">
              {t('shell.noOrganization.createOrganization')}
            </Button>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

// Its own island, like the rest of the shell; shares the organization read with the sidebar through the query cache.
export function NoOrganizationNotice() {
  return (
    <Providers>
      <NoOrganizationNoticeInner />
    </Providers>
  )
}
