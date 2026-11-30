import { useState } from 'react'
import { readFoldedNavGroups, writeFoldedNavGroups } from 'services/folded-nav-groups'

// Which sidebar groups the user collapsed, remembered per browser. Read in an island that only mounts in the browser.
export function useFoldedNavGroups() {
  const [folded, setFolded] = useState<string[]>(readFoldedNavGroups)

  function toggle(key: string) {
    const nextFolded = folded.includes(key)
      ? folded.filter((item) => item !== key)
      : [...folded, key]
    writeFoldedNavGroups(nextFolded)
    setFolded(nextFolded)
  }

  return { folded, toggle }
}
