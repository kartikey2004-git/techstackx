const UNKNOWN = "Unknown";

/** SWAPI height is centimeters as a string (e.g. "172", "unknown"). */
export function formatHeightMeters(height: string): string {
  const cm = Number(height.replace(/,/g, ""));
  if (!height || Number.isNaN(cm)) return UNKNOWN;
  return `${(cm / 100).toFixed(2)} m`;
}

/** SWAPI mass is kilograms as a string (e.g. "77", "1,358", "unknown"). */
export function formatMassKg(mass: string): string {
  const kg = Number(mass.replace(/,/g, ""));
  if (!mass || Number.isNaN(kg)) return UNKNOWN;
  return `${kg.toLocaleString()} kg`;
}

export function formatBirthYear(birthYear: string): string {
  return birthYear && birthYear !== "unknown" ? birthYear : UNKNOWN;
}
