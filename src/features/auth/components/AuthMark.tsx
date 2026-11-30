import logoDark from 'assets/logo/logo-dark.png'
import logoLight from 'assets/logo/logo-light.png'
import { projectConfig } from 'config/project-config'

// The product's mark at the top of every auth form. Each product draws its own here.
export function AuthMark() {
  return (
    <span className="flex h-11 items-center">
      <img
        alt={projectConfig.displayName}
        className="h-7 w-auto dark:hidden"
        height={logoDark.height}
        src={logoDark.src}
        width={logoDark.width}
      />
      <img
        alt={projectConfig.displayName}
        className="hidden h-7 w-auto dark:block"
        height={logoLight.height}
        src={logoLight.src}
        width={logoLight.width}
      />
    </span>
  )
}
