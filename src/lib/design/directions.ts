export const DIRECTIONS = ['signal', 'editorial', 'bento', 'kinetic'] as const
export type Direction = (typeof DIRECTIONS)[number]

export const MODES = ['light', 'dark'] as const
export type Mode = (typeof MODES)[number]

export const DEFAULT_DIRECTION: Direction = 'signal'
export const DEFAULT_MODE: Mode = 'light'

export type DirectionMeta = {
  id: Direction
  name: string
  ideology: string
  essence: string
  hero: 'panel' | 'typographic' | 'bento' | 'kinetic'
  features: 'hairline' | 'editorial' | 'bento' | 'glass'
  strip: 'inline' | 'minimal' | 'marquee'
  header: 'solid' | 'hairline' | 'floating' | 'blur'
  headingClass: string
  swatch: readonly [string, string]
}

export const directionList: readonly DirectionMeta[] = [
  {
    id: 'signal',
    name: 'Signal',
    ideology: 'Instrument-panel engineering',
    essence: 'Hairline precision. One accent, used once. Product as proof.',
    hero: 'panel',
    features: 'hairline',
    strip: 'inline',
    header: 'hairline',
    headingClass: 'font-semibold tracking-[-0.03em]',
    swatch: ['#0b0d10', '#2dd4bf'],
  },
  {
    id: 'editorial',
    name: 'Editorial',
    ideology: 'Quiet authority',
    essence: 'Cream paper, generous air, typeset like a journal.',
    hero: 'typographic',
    features: 'editorial',
    strip: 'minimal',
    header: 'hairline',
    headingClass: 'font-medium tracking-[-0.02em]',
    swatch: ['#f5f0e8', '#c2410c'],
  },
  {
    id: 'bento',
    name: 'Bento',
    ideology: 'Structure as story',
    essence: 'Modular tiles, size as hierarchy, systems you can see.',
    hero: 'bento',
    features: 'bento',
    strip: 'marquee',
    header: 'floating',
    headingClass: 'font-semibold tracking-[-0.03em]',
    swatch: ['#f4f5f7', '#1d4ed8'],
  },
  {
    id: 'kinetic',
    name: 'Kinetic',
    ideology: 'Momentum',
    essence: 'Oversized type, woven gradient, motion with purpose.',
    hero: 'kinetic',
    features: 'glass',
    strip: 'marquee',
    header: 'blur',
    headingClass: 'font-bold tracking-[-0.04em]',
    swatch: ['#07070a', '#7c3aed'],
  },
] as const

export function isDirection(value: unknown): value is Direction {
  return typeof value === 'string' && (DIRECTIONS as readonly string[]).includes(value)
}

export function isMode(value: unknown): value is Mode {
  return typeof value === 'string' && (MODES as readonly string[]).includes(value)
}

export function resolveDirection(value: unknown): Direction {
  return isDirection(value) ? value : DEFAULT_DIRECTION
}

export function resolveMode(value: unknown): Mode {
  return isMode(value) ? value : DEFAULT_MODE
}

export function directionMeta(direction: Direction): DirectionMeta {
  return directionList.find((item) => item.id === direction) ?? directionList[0]
}
