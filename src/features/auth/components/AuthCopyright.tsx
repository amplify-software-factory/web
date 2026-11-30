import { Trans } from 'react-i18next'
import 'providers/i18n-config'

// Footer line of the auth form panel, kept apart from the form at the panel's foot.
export function AuthCopyright() {
  return (
    <p className="text-caption text-muted-foreground whitespace-nowrap">
      <Trans
        components={{ strong: <strong className="text-foreground font-semibold" /> }}
        i18nKey="auth.copyright"
        values={{ year: new Date().getFullYear() }}
      />
    </p>
  )
}
