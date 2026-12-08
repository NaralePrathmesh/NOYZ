import { Cookie, Droplets, Flame, Gift, LayoutGrid, Leaf, Milk, Moon, Sparkles, Star, Waves, Wind } from 'lucide-react'
import Forge from '@/components/ui/forge-hardware-hero'
import type { ForgeProps } from '@/components/ui/forge-hardware-hero'

import board from '@/assets/hero/board.jpg'
import boardSmall from '@/assets/hero/board-960.jpg'
import oh from '@/assets/hero/oh.webp'
import unmute from '@/assets/hero/unmute.webp'
import detour from '@/assets/hero/detour.webp'
import looseends from '@/assets/hero/looseends.webp'
import rinse from '@/assets/hero/rinse.webp'
import mylkoh from '@/assets/hero/mylkoh.webp'
import mylkunmute from '@/assets/hero/mylkunmute.webp'
import mylkdetour from '@/assets/hero/mylkdetour.webp'
import solidoh from '@/assets/hero/solidoh.webp'
import candle from '@/assets/hero/candle.webp'
import salty from '@/assets/hero/salty.webp'

/**
 * The NOYZ hero: the Forge block with a vanity tray of NOYZ bottles in place of the workbench.
 * Picking a mood lifts the bottles that fit it; the lineup dock adds them to the page's bag.
 *
 * The tray photo and cut-outs come from scratchpad/compose.py: each product's transparent packshot
 * is laid on a stone surface, and the box below is exactly where it was placed (percent of the photo).
 */

declare global {
  interface Window {
    NOYZ?: { addKit: (items: Array< { name: string; price: number; img: string } >) => void }
  }
}

const PRICE: Record< string, number > = {
  oh: 7499, unmute: 7499, detour: 7499, looseends: 7499, rinse: 7499,
  mylkoh: 8299, mylkunmute: 8299, mylkdetour: 8299,
  solidoh: 3699, candle: 4699, salty: 3699
}

const categories: NonNullable< ForgeProps['categories'] > = {
  edp: { label: 'Eau de Parfum', icon: Droplets, href: '#shop', blurb: 'The 50ml signatures.' },
  mylk: { label: 'Mylk de Parfum', icon: Milk, href: '#mylk', blurb: 'Alcohol-free fragrance milk.' },
  solid: { label: 'Solid Fragrance', icon: Sparkles, href: '#shop', blurb: 'Swipe-on, pocket-sized.' },
  mist: { label: 'Hair + Body Mist', icon: Wind, href: '#shop', blurb: 'Light, all-over scent.' },
  home: { label: 'Candles', icon: Flame, href: '#shop', blurb: 'The scents, for the room.' }
}

const tools: NonNullable< ForgeProps['tools'] > = {
  mylkoh: { name: 'Only Human Mylk', category: 'mylk', href: '#mylk', box: [3.625, 5.347, 10.438, 38.743], image: mylkoh },
  solidoh: { name: 'Only Human Solid', category: 'solid', href: '#shop', box: [14.688, 9.193, 22.125, 34.897], image: solidoh },
  mylkunmute: { name: 'Unmute Mylk', category: 'mylk', href: '#mylk', box: [37.438, 5.347, 10.438, 38.743], image: mylkunmute },
  candle: { name: 'Loose Ends Candle', category: 'home', href: '#shop', box: [48.5, 22.326, 27.0, 21.764], image: candle },
  salty: { name: 'Salty Mist', category: 'mist', href: '#shop', box: [76.125, 3.752, 9.188, 40.338], image: salty },
  mylkdetour: { name: 'Detour Mylk', category: 'mylk', href: '#mylk', box: [85.938, 5.347, 10.438, 38.743], image: mylkdetour },
  oh: { name: 'Only Human', category: 'edp', href: '#shop', box: [3.188, 63.79, 19.188, 32.833], image: oh },
  unmute: { name: 'Unmute', category: 'edp', href: '#shop', box: [20.562, 62.477, 22.938, 34.146], image: unmute },
  looseends: { name: 'Loose Ends', category: 'edp', href: '#shop', box: [41.688, 64.447, 12.937, 32.176], image: looseends },
  rinse: { name: 'Rinse Cycle', category: 'edp', href: '#shop', box: [52.812, 63.79, 21.812, 32.833], image: rinse },
  detour: { name: 'Detour', category: 'edp', href: '#shop', box: [72.812, 62.477, 24.0, 34.146], image: detour }
}

const projects: NonNullable< ForgeProps['projects'] > = [
  { id: 'all', label: 'All scents', icon: LayoutGrid, tools: [], title: ['Fragrance', 'Fueled By', 'Feeling.'] },
  { id: 'cozy', label: 'Cozy & sweet', icon: Cookie, tools: ['oh', 'mylkoh', 'unmute', 'mylkunmute', 'solidoh'], title: ['Warm', 'Skin,', 'Soft Mood.'] },
  { id: 'fresh', label: 'Fresh & clean', icon: Waves, tools: ['rinse', 'salty', 'detour', 'mylkdetour'], title: ['Fresh', 'Out Of', 'The Wash.'] },
  { id: 'night', label: 'Night out', icon: Moon, tools: ['looseends', 'detour', 'unmute', 'candle'], title: ['Late', 'Nights,', 'Bold Notes.'] },
  { id: 'gift', label: 'Gift a ritual', icon: Gift, tools: ['mylkoh', 'oh', 'solidoh', 'candle'], title: ['Give', 'Something', 'Felt.'] }
]

export default function NoyzHero() {
  const handleAdd = (ids: string[]) => {
    window.NOYZ?.addKit(ids.map(id => ({ name: tools[id].name, price: PRICE[id], img: tools[id].image })))
  }

  return (
    <Forge
      hideNav
      brand={{ name: 'NOYZ', href: '#' }}
      copy={{
        eyebrow: 'Fragrance fueled by feeling',
        subtext: 'Gender-free scents made in Los Angeles. Pick a mood and we’ll lift the bottles that fit it — or tap any one to build your own lineup.',
        primary: { label: 'Shop Bestsellers', href: '#shop' },
        secondary: { label: 'Take the Scent Quiz', href: '#quiz' },
        picker: 'Pick a mood',
        hint: 'Tap any bottle to add or remove it',
        trust: ['Free shipping on ₹1,999+', 'Free croc wallet on ₹7,499+', 'Made in Los Angeles']
      }}
      categories={categories}
      categoryOrder={['edp', 'mylk', 'solid', 'mist', 'home']}
      tools={tools}
      projects={projects}
      defaultProject='all'
      boardImage={{
        large: board,
        small: boardSmall,
        width: 1600,
        height: 1066,
        alt: 'NOYZ Mylk de Parfum, solid fragrance, candle, hair mist and five Eau de Parfum bottles lined up on a stone tray'
      }}
      kitLabels={{ title: 'Your lineup', one: 'scent', many: 'scents', empty: 'Tap bottles on the tray to build a lineup.' }}
      onAddToCart={handleAdd}
      // Fresh: a pale mint page with deep green for the accent, so dark text and buttons stay easy to read
      theme={{
        page: '#E8F2EC',
        card: '#FFFFFF',
        ink: '#14231B',
        grey: '#56665D',
        accent: '#2F6B4F',
        accentDeep: '#24573F',
        onAccent: '#FFFFFF',
        line: 'rgba(20, 35, 27, 0.12)'
      }}
      shader={{ base: [0.91, 0.949, 0.925], light: [1, 1, 1], intensity: 0.12, dust: 0.12, vignette: 0.96 }}
      boardOptions={{ dim: 0.72, lampRest: { x: 18, y: 10 } }}
      // Quiet ambient touches: mint and peach drifting behind, a turning seal, a rating card and a scroll cue
      decor={{
        aurora: ['rgba(120, 196, 158, 0.55)', 'rgba(240, 186, 160, 0.45)', 'rgba(160, 214, 198, 0.6)'],
        seal: { text: 'Gender-free • Clean • Made in LA • ', icon: Leaf },
        stat: { value: '4.9 / 5', label: 'from 14k+ reviews', icon: Star },
        scrollCue: { label: 'Scroll to explore', href: '#moods' }
      }}
    />
  )
}
