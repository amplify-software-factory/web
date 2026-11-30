import { Amplify } from 'aws-amplify'
import outputs from '../../amplify_outputs.json'

let configured = false

// WARNING: no `{ ssr: true }`. That flag moves the Cognito tokens from `localStorage` to cookies, sent with
// every request. Nothing reads the session on a server, so cookies buy nothing: they once grew past Node's
// 16384-byte header limit and made the dev server answer 431 to every request.
export function configureAmplify(): void {
  if (configured) {
    return
  }

  Amplify.configure(outputs)
  configured = true
}
