/** Deterministic Picsum URL so a character keeps the same image across rerenders. */
export function getPicsumUrl(seed: string, size = 400): string {
  return `https://picsum.photos/seed/${seed}/${size}/${size}`;
}
