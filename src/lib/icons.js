import {
  Award,
  Braces,
  Briefcase,
  Building2,
  Clapperboard,
  Code2,
  Fingerprint,
  Gamepad2,
  Layers,
  Megaphone,
  Mic,
  Network,
  PenLine,
  ShoppingBag,
  Wifi,
} from 'lucide-react'

/**
 * Explicit icon registry. Data files reference icons by string name; this maps
 * those names to components so the data stays serialisable and tree-shaking
 * still works.
 */
export const icons = {
  Award,
  Braces,
  Briefcase,
  Building2,
  Clapperboard,
  Code2,
  Fingerprint,
  Gamepad2,
  Layers,
  Megaphone,
  Mic,
  Network,
  PenLine,
  ShoppingBag,
  Wifi,
}

/** Look up an icon by name, falling back to a neutral glyph. */
export function getIcon(name) {
  return icons[name] ?? Braces
}
