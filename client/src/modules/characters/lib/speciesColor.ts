export type SpeciesColorClasses = {
  ring: string;
  badge: string;
};

/**
 * Centralized species -> color mapping so no component has to hardcode
 * per-species colors. Extend this map to support more species.
 */
const SPECIES_COLORS: Record<string, SpeciesColorClasses> = {
  human: {
    ring: "ring-primary/15 group-hover/card:ring-primary/50",
    badge: "bg-primary/15 text-primary",
  },
  droid: {
    ring: "ring-sky-500/15 group-hover/card:ring-sky-500/50",
    badge: "bg-sky-500/15 text-sky-600 dark:text-sky-300",
  },
  wookie: {
    ring: "ring-amber-700/15 group-hover/card:ring-amber-700/50",
    badge: "bg-amber-700/15 text-amber-700 dark:text-amber-400",
  },
  rodian: {
    ring: "ring-emerald-500/15 group-hover/card:ring-emerald-500/50",
    badge: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300",
  },
  "twi'lek": {
    ring: "ring-fuchsia-500/15 group-hover/card:ring-fuchsia-500/50",
    badge: "bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-300",
  },
  unknown: {
    ring: "ring-border",
    badge: "bg-muted text-muted-foreground",
  },
};

const DEFAULT_SPECIES_COLOR = SPECIES_COLORS.unknown;

export function getSpeciesColorClasses(speciesName: string): SpeciesColorClasses {
  return SPECIES_COLORS[speciesName.toLowerCase()] ?? DEFAULT_SPECIES_COLOR;
}
