import { Button } from 'components/ui/Button'
import { Dialog as DialogPrimitive } from 'radix-ui'

interface ConfirmDialogProps {
  cancelLabel: string
  confirmLabel: string
  description: string
  destructive?: boolean
  onConfirm: () => void
  onOpenChange: (open: boolean) => void
  open: boolean
  pending?: boolean
  title: string
}

function ConfirmDialog({
  cancelLabel,
  confirmLabel,
  description,
  destructive = false,
  onConfirm,
  onOpenChange,
  open,
  pending = false,
  title,
}: ConfirmDialogProps) {
  return (
    <DialogPrimitive.Root onOpenChange={onOpenChange} open={open}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="bg-foreground/40 fixed inset-0 z-(--z-overlay)" />
        <DialogPrimitive.Content className="border-border bg-card shadow-pop fixed inset-x-4 top-1/2 z-(--z-overlay) mx-auto flex max-w-md -translate-y-1/2 flex-col gap-4 rounded-2xl border p-6">
          <DialogPrimitive.Title className="font-heading text-heading">
            {title}
          </DialogPrimitive.Title>
          <DialogPrimitive.Description className="text-body-sm text-muted-foreground">
            {description}
          </DialogPrimitive.Description>
          <div className="flex justify-end gap-2">
            <DialogPrimitive.Close asChild>
              <Button size="sm" type="button" variant="outline">
                {cancelLabel}
              </Button>
            </DialogPrimitive.Close>
            <Button
              loading={pending}
              onClick={onConfirm}
              size="sm"
              type="button"
              variant={destructive ? 'destructive' : 'default'}
            >
              {confirmLabel}
            </Button>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

export { ConfirmDialog }
