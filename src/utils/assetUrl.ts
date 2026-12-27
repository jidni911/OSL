/**
 * Resolves root-relative public/asset paths against Vite's configured BASE_URL
 * so both local dev ('/') and GitHub Pages project subpaths ('/<repo>/') work seamlessly.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${cleanPath}`;
}
