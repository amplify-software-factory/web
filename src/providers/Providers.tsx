import { QueryClientProvider } from '@tanstack/react-query'
import { configureAmplify } from 'providers/amplify-config'
import { queryClient } from 'providers/query-client-config'
import type { ReactNode } from 'react'

configureAmplify()

interface ProvidersProps {
  children: ReactNode
}

export function Providers({ children }: ProvidersProps): ReactNode {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}
