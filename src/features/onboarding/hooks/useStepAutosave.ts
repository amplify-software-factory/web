import { useEffect } from 'react'
import type { FieldValues, UseFormReturn } from 'react-hook-form'

// Every change reaches the step's owner with the field that changed: valid or not. Continue validates.
export function useStepAutosave<TValues extends FieldValues>(
  form: UseFormReturn<TValues>,
  onChange: (values: TValues, changedField?: string) => void,
): void {
  const { subscribe } = form
  useEffect(
    () =>
      subscribe({
        callback: ({ name, values }) => onChange(values as TValues, name),
        formState: { values: true },
      }),
    [onChange, subscribe],
  )
}
