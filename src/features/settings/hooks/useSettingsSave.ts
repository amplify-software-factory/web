import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { FieldValues, UseFormReturn } from 'react-hook-form'

export function useSettingsSave<TValues extends FieldValues>(
  form: UseFormReturn<TValues>,
  write: (values: TValues) => Promise<void>,
  queryKey: readonly string[],
) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: write,
    onError: () => {
      form.reset()
    },
    onSuccess: async (_data, saved) => {
      form.reset(saved)
      await queryClient.invalidateQueries({ queryKey })
    },
  })
}
