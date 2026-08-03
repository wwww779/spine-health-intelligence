/** Builds public asset URLs for both local development and GitHub Pages. */
export function asset(path: string) {
  const relativePath = path.startsWith("/") ? path.slice(1) : path;
  return `${import.meta.env.BASE_URL}${relativePath}`;
}
