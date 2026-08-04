/** Extracts the trailing numeric id from a SWAPI resource URL, e.g. ".../people/1/" -> "1". */
export function getIdFromUrl(url: string): string {
  const match = url.match(/\/(\d+)\/?$/);
  return match ? match[1] : url;
}
