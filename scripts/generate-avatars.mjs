/* One-shot generator for the synthetic patient portraits in public/avatars.
   DiceBear is a devDependency and is never imported by the app: this script
   renders the SVGs once and the files are committed, so the demo has no
   runtime dependency and makes no third-party requests. Rerun with
   `corepack pnpm generate:avatars` after changing FACE_COUNT or a seed. */

import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createAvatar } from '@dicebear/core'
import { micah as style } from '@dicebear/collection'

const FACE_COUNT = 24
const OUT_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'avatars')

/* "micah" is the one DiceBear style that reads as a portrait rather than a
   mascot. Features are picked off the index rather than left to the seed so
   that every one of the 24 faces is visibly distinct at 24px, which is the
   size the register renders them. */
const BASE_COLOR = [
  'f9c9b6', 'f2b195', 'e8a882', 'd99368', 'c68642', 'b3763f', 'a06a3d', '8d5524',
  '7c4a24', '6b3d1c', '5c3a22', '4f3220', '412a1a', '38251a',
]
const HAIR_COLOR = ['2b1b12', '1c1310', '3d2415', '141210', '4a2f1c', '5b3a21', '6b4a2f']
const BACKGROUND = ['#e2e8f0', '#dbe3ee', '#eef2f7', '#d7e0ea', '#e8edf3', '#cfd9e6']
const SHIRT_COLOR = ['#334155', '#475569', '#1e293b', '#64748b', '#0f172a', '#94a3b8', '#3f3f46']
const HAIR = ['fonze', 'mrT', 'dougFunny', 'mrClean', 'dannyPhantom', 'full', 'turban', 'pixie']
const EYES = ['eyes', 'round', 'eyesShadow', 'smiling', 'smilingShadow']
const BROWS = ['up', 'down', 'eyelashesUp', 'eyelashesDown']
const NOSE = ['curve', 'pointed', 'round']
const MOUTH = ['smile', 'laughing', 'smirk', 'nervous', 'pucker', 'surprised']
const SHIRT = ['open', 'crew', 'collared']

const pick = (pool, i) => pool[i % pool.length]

mkdirSync(OUT_DIR, { recursive: true })

for (let i = 0; i < FACE_COUNT; i += 1) {
  const avatar = createAvatar(style, {
    seed: `codebyte-face-${i + 1}`,
    baseColor: [pick(BASE_COLOR, i * 5)],
    hairColor: [pick(HAIR_COLOR, i * 3)],
    facialHairColor: [pick(HAIR_COLOR, i * 3)],
    backgroundColor: [pick(BACKGROUND, i * 2)],
    shirtColor: [pick(SHIRT_COLOR, i * 5)],
    hair: [pick(HAIR, i)],
    eyes: [pick(EYES, i * 3)],
    eyebrows: [pick(BROWS, i * 5)],
    nose: [pick(NOSE, i * 2)],
    mouth: [pick(MOUTH, i * 3)],
    shirt: [pick(SHIRT, i)],
    glasses: ['round'],
    glassesProbability: i % 3 === 0 ? 100 : 0,
    facialHairProbability: i % 4 === 0 ? 100 : 0,
    earringsProbability: i % 5 === 0 ? 100 : 0,
  })
  writeFileSync(join(OUT_DIR, `face-${i + 1}.svg`), avatar.toString(), 'utf8')
}

console.log(`wrote ${FACE_COUNT} avatars to ${OUT_DIR}`)