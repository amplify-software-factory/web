// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs'
import { extname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const SRC_DIR = fileURLToPath(new URL('../..', import.meta.url))
const SCANNED_EXTENSIONS = new Set(['.astro', '.css', '.ts', '.tsx'])
const SKIPPED_DIRS = new Set(['__tests__', 'schema-types'])

const ALLOWED_FILES = new Map([
  ['components/icons/GoogleIcon.tsx', "Google's brand guidelines mandate its four-colour mark"],
  ['pages/500.astro', 'self-contained inline styles — it must render when everything else failed'],
  ['styles/tokens.css', 'the one declaration site for token values'],
])

const COMMENT_LINE = /^(\/\/|\/\*|\*|\{\/\*|<!--)/
const BARE_LENGTH = /^-?[\d.]+(px|rem|em)$/

const COLOUR_LITERAL =
  /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b|\b(?:rgba?|hsla?|oklch)\(/
const PALETTE_COLOUR =
  /(?<![\w-])(?:bg|text|border|ring|fill|stroke|from|via|to|outline|divide|decoration)-(?:white|black|slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)(?:-\d+)?\b/
const ARBITRARY_TOKEN_VALUE =
  /(?<![\w-])(?:bg|text|border|ring|fill|stroke|shadow|rounded|z|tracking|leading|font)-\[/
const ARBITRARY_SPACING =
  /(?<![\w-])-?(?:gap-[xy]|space-[xy]|min-[wh]|max-[wh]|[pm][xytrbl]?|gap|size|[wh]|inset|top|right|bottom|left)-\[([^\]]+)\]/g
const INLINE_STYLE = /\bstyle=/
const RAW_LAYER = /(?<![\w-])z-\d+\b/

interface Rule {
  name: string
  test: (line: string, extension: string) => boolean
}

const RULES: Rule[] = [
  { name: 'raw colour literal', test: (line) => COLOUR_LITERAL.test(line) },
  { name: 'Tailwind palette colour', test: (line) => PALETTE_COLOUR.test(line) },
  {
    name: 'arbitrary colour/type/radius/shadow/z value',
    test: (line) => ARBITRARY_TOKEN_VALUE.test(line),
  },
  { name: 'raw z-index (use a --z-* layer)', test: (line) => RAW_LAYER.test(line) },
  {
    name: 'arbitrary spacing/size length',
    test: (line) =>
      [...line.matchAll(ARBITRARY_SPACING)].some((match) => BARE_LENGTH.test(match[1])),
  },
  {
    name: 'inline style attribute (the CSP drops it)',
    test: (line, extension) =>
      extension !== '.ts' && extension !== '.css' && INLINE_STYLE.test(line),
  },
]

function listSourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) {
      return SKIPPED_DIRS.has(entry.name) ? [] : listSourceFiles(path)
    }
    return SCANNED_EXTENSIONS.has(extname(entry.name)) ? [path] : []
  })
}

function findViolations(): string[] {
  return listSourceFiles(SRC_DIR).flatMap((path) => {
    const file = relative(SRC_DIR, path)
    if (ALLOWED_FILES.has(file)) {
      return []
    }

    const extension = extname(path)
    return readFileSync(path, 'utf8')
      .split('\n')
      .flatMap((line, index) => {
        if (COMMENT_LINE.test(line.trim())) {
          return []
        }
        return RULES.filter((rule) => rule.test(line, extension)).map(
          (rule) => `src/${file}:${index + 1} — ${rule.name}: ${line.trim()}`,
        )
      })
  })
}

describe('design tokens', () => {
  it('scans the source tree', () => {
    expect(listSourceFiles(SRC_DIR).length).toBeGreaterThan(50)
  })

  it('finds no hardcoded colour, type, spacing, radius, shadow, layer or inline style outside the allowed files', () => {
    expect(findViolations()).toEqual([])
  })

  it.each([
    ['class="bg-[#c2410c]"', 'raw colour literal'],
    ["className='text-orange-600'", 'Tailwind palette colour'],
    [
      'hover:bg-[color-mix(in_oklch,var(--primary),black_10%)]',
      'arbitrary colour/type/radius/shadow/z value',
    ],
    ['class="text-[15px]"', 'arbitrary colour/type/radius/shadow/z value'],
    ['class="relative z-50"', 'raw z-index (use a --z-* layer)'],
    ['class="mt-[13px]"', 'arbitrary spacing/size length'],
    ['class="-mt-[13px]"', 'arbitrary spacing/size length'],
    ['class="md:-top-[3px]"', 'arbitrary spacing/size length'],
    ['<div style={{ color: "red" }}>', 'inline style attribute (the CSP drops it)'],
  ])('refuses %s', (line, ruleName) => {
    const matched = RULES.filter((rule) => rule.test(line, '.tsx')).map((rule) => rule.name)
    expect(matched).toContain(ruleName)
  })

  it.each([
    'grid-cols-[16rem_1fr]',
    'max-w-[14ch]',
    'size-[60%]',
    'h-[calc(100dvh-8rem)]',
    'has-data-[icon=inline-end]:pr-3.5',
    'z-(--z-raised)',
  ])('allows layout geometry and token references: %s', (line) => {
    expect(RULES.filter((rule) => rule.test(line, '.tsx'))).toEqual([])
  })
})
