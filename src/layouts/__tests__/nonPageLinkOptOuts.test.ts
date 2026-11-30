// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { describe, expect, it } from 'vitest'

const MACHINE_EXTENSION = String.raw`\.(?:md|json|txt|xml)`
const MACHINE_HREF_ATTRIBUTE = new RegExp(
  String.raw`href=(?:"[^"]*${MACHINE_EXTENSION}"|\{\`[^\`]*${MACHINE_EXTENSION}\`\})`,
)
const MACHINE_HREF_PROPERTY = new RegExp(
  String.raw`href:\s*['"\`][^'"\`]*${MACHINE_EXTENSION}['"\`]`,
)
const MAPPED_HREF = /href=\{\w+\.href\}/
const SOURCE_ROOT = join(process.cwd(), 'src')
const SKIPPED_DIRECTORIES = new Set(['__tests__', 'schema-types'])

function listSourceFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) {
      return SKIPPED_DIRECTORIES.has(entry.name) ? [] : listSourceFiles(path)
    }
    return /\.(?:astro|tsx)$/.test(entry.name) ? [path] : []
  })
}

function hasBothOptOuts(anchorTag: string): boolean {
  return (
    /\sdata-astro-reload[\s/>]/.test(anchorTag) && anchorTag.includes('data-astro-prefetch="false"')
  )
}

function findTagEnd(source: string, start: number): number {
  let depth = 0
  for (let index = start; index < source.length; index++) {
    const character = source[index]
    if (character === '{') {
      depth++
    } else if (character === '}') {
      depth--
    } else if (character === '>' && depth === 0) {
      return index
    }
  }
  return source.length - 1
}

function findAnchorTags(source: string): string[] {
  const tags: string[] = []
  const anchorStart = /<a[\s>]/g
  for (let match = anchorStart.exec(source); match; match = anchorStart.exec(source)) {
    tags.push(source.slice(match.index, findTagEnd(source, match.index) + 1))
  }
  return tags
}

function findMissingOptOuts(source: string): string[] {
  const declaresMachineHref =
    MACHINE_HREF_PROPERTY.test(source) || MACHINE_HREF_ATTRIBUTE.test(source)
  return findAnchorTags(source).filter((tag) => {
    const machineLink =
      MACHINE_HREF_ATTRIBUTE.test(tag) || (declaresMachineHref && MAPPED_HREF.test(tag))
    return machineLink && !hasBothOptOuts(tag)
  })
}

describe('non-page link opt-outs (web §2.5)', () => {
  it('reports a machine link that is missing an opt-out', () => {
    const source = [
      '<a href="/post.json">/post.json</a>',
      `<a href={\`/post/\${slug}.md\`} data-astro-reload>.md</a>`,
      '<a href="/terms">Terms</a>',
      '<a href="/llms.txt" data-astro-reload data-astro-prefetch="false">llms.txt</a>',
    ].join('\n')

    expect(findMissingOptOuts(source)).toEqual([
      '<a href="/post.json">',
      `<a href={\`/post/\${slug}.md\`} data-astro-reload>`,
    ])
  })

  it('reports a mapped link whose list declares a machine href', () => {
    const source =
      "const links = [{ href: '/post.md' }]\n{links.map((link) => <a\n  href={link.href}\n>x</a>)}"

    expect(findMissingOptOuts(source)).toHaveLength(1)
  })

  it('finds no missing opt-out in src', () => {
    const offenders = listSourceFiles(SOURCE_ROOT).flatMap((path) =>
      findMissingOptOuts(readFileSync(path, 'utf8')).map(
        (tag) => `${relative(SOURCE_ROOT, path)}: ${tag}`,
      ),
    )

    expect(offenders).toEqual([])
  })
})
