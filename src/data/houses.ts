import type { ImageMetadata } from 'astro'

import emraldspark from '@/assets/emraldspark.png'
import goldlight from '@/assets/goldlight.png'
import moonwind from '@/assets/moonwind.png'
import scarletnova from '@/assets/scarletnova.png'

/*
 * The four s1 houses ("vibes"). Each finisher and lead belongs to one.
 *
 * Class names are written out in full so Tailwind finds them; the Next app
 * built `hover:border-${vibe}-faded` at runtime and safelisted the results.
 */

export type House = 'scarletnova' | 'moonwind' | 'goldlight' | 'emraldspark'

interface HouseStyle {
  image: ImageMetadata
  /** House-coloured text: the profile's name, house and project links. */
  text: string
  /** Hall-of-fame card border on hover. */
  hoverBorder: string
  /** "View Profile" badge background on hover. */
  hoverBg: string
}

export const houses: Record<House, HouseStyle> = {
  scarletnova: {
    image: scarletnova,
    text: 'text-scarletnova',
    hoverBorder: 'hover:border-scarletnova-faded',
    hoverBg: 'hover:bg-scarletnova',
  },
  moonwind: {
    image: moonwind,
    text: 'text-moonwind',
    hoverBorder: 'hover:border-moonwind-faded',
    hoverBg: 'hover:bg-moonwind',
  },
  goldlight: {
    image: goldlight,
    text: 'text-goldlight',
    hoverBorder: 'hover:border-goldlight-faded',
    hoverBg: 'hover:bg-goldlight',
  },
  emraldspark: {
    image: emraldspark,
    text: 'text-emraldspark',
    hoverBorder: 'hover:border-emraldspark-faded',
    hoverBg: 'hover:bg-emraldspark',
  },
}

/** The hero and banner order. */
export const houseOrder: House[] = ['scarletnova', 'moonwind', 'goldlight', 'emraldspark']
