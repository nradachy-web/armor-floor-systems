/** Route plain <img>/<a>/url() paths through asset() so the GitHub Pages basePath
 *  is prefixed. next/link + next/image are basePath-aware already. Set BASE to ""
 *  at domain cutover (armorfloorsystems.com) and add public/CNAME. */
export const BASE = "/armor-floor-systems";

export function asset(path: string): string {
  if (!path) return path;
  if (/^https?:\/\//.test(path)) return path;
  if (path.startsWith("/")) return `${BASE}${path}`;
  return path;
}
