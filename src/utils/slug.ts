/**
 * Convert a string to a URL-friendly slug
 * @param str - The string to convert
 * @returns A slugified version of the string
 */
export function toSlug(str: string): string {
  return str
    .toLowerCase()
    .replace(/\s+/g, '-')      // Replace spaces with hyphens
    .replace(/[^\w-]+/g, '')   // Remove non-word characters except hyphens
    .replace(/-+/g, '-')       // Replace multiple hyphens with single hyphen
    .replace(/^-+/, '')        // Remove leading hyphens
    .replace(/-+$/, '');       // Remove trailing hyphens
}
