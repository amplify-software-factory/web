import { Button } from 'components/ui/Button'
import 'providers/i18n-config'
import { useTranslation } from 'react-i18next'

interface SettingsSaveBarProps {
  onDiscard: () => void
  saveLabel?: string
  saving: boolean
}

export function SettingsSaveBar({ onDiscard, saveLabel, saving }: SettingsSaveBarProps) {
  const { t } = useTranslation()
  return (
    <div
      className="animate-fade-in border-border-strong bg-card shadow-pop sticky bottom-3 z-(--z-raised) flex flex-wrap items-center justify-end gap-2 rounded-2xl border px-3.5 py-2.5"
      role="status"
    >
      <span className="text-body-sm mr-auto flex items-center gap-2 font-medium">
        <span className="bg-warning size-2 rounded-full" />
        {t('settings.saveBar.unsaved')}
      </span>
      <Button onClick={onDiscard} size="sm" type="button" variant="ghost">
        {t('settings.saveBar.discard')}
      </Button>
      <Button loading={saving} size="sm" type="submit">
        {saveLabel ?? t('settings.saveBar.save')}
      </Button>
    </div>
  )
}
