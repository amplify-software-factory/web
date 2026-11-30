import { Button } from 'components/ui/Button'
import { Separator } from 'components/ui/Separator'
import { ArrowRight } from 'lucide-react'

interface AuthSwitchLinkProps {
  href: string
  label: string
  prefix: string
}

// The other-flow action under a form: a separator line with its prompt, then an outline button.
export function AuthSwitchLink({ href, label, prefix }: AuthSwitchLinkProps) {
  return (
    <>
      <Separator
        className="text-caption-sm my-5 font-medium tracking-widest uppercase"
        label={prefix}
      />
      <Button
        asChild
        className="border-border hover:border-brand hover:text-brand bg-transparent font-medium hover:bg-transparent"
        fullWidth
        size="lg"
        variant="outline"
      >
        <a href={href}>
          {label}
          <ArrowRight aria-hidden="true" data-icon="inline-end" />
        </a>
      </Button>
    </>
  )
}
