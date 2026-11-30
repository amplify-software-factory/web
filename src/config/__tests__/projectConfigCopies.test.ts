// @vitest-environment node
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { projectConfig } from 'config/project-config'
import { describe, expect, it } from 'vitest'

// CI's build step and the config bootstrap cannot import project-config.ts, so each repeats one value.
// This fails when a fork changes projectConfig and leaves a copy behind. Vitest runs from the web root.
function readRepoFile(path: string): string {
  return readFileSync(resolve(process.cwd(), path), 'utf8')
}

describe('copies of projectConfig outside TypeScript', () => {
  it('amplify.yml builds each branch for its site origin', () => {
    const amplifyBuild = readRepoFile('amplify.yml')
    expect(amplifyBuild).toContain(`echo ${projectConfig.siteOrigins.prod} ||`)
    expect(amplifyBuild).toContain(`echo ${projectConfig.siteOrigins.main})`)
  })

  it('config-pull.sh defaults to the GitHub org', () => {
    expect(readRepoFile('scripts/config/config-pull.sh')).toContain(
      `GITHUB_ORG="\${GITHUB_ORG:-${projectConfig.githubOrg}}"`,
    )
  })
})
