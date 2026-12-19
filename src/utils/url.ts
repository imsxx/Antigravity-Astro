function normalizeBase(base: string | undefined): string {
  if (!base || base === '/') return '/';
  const withLeadingSlash = base.startsWith('/') ? base : `/${base}`;
  return withLeadingSlash.endsWith('/') ? withLeadingSlash : `${withLeadingSlash}/`;
}

function configuredBase(): string {
  try {
    return import.meta.env.BASE_URL || '/';
  } catch {
    return '/';
  }
}

function isExternalOrFragment(path: string): boolean {
  return /^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(path);
}

export function withBase(path: string): string {
  if (!path || isExternalOrFragment(path)) return path;

  const base = normalizeBase(configuredBase());
  if (base === '/') return path.startsWith('/') ? path : `/${path}`;

  const basePrefix = base.slice(0, -1);
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const alreadyPrefixed =
    normalizedPath === basePrefix ||
    normalizedPath.startsWith(`${basePrefix}/`) ||
    normalizedPath.startsWith(`${basePrefix}?`) ||
    normalizedPath.startsWith(`${basePrefix}#`);

  if (alreadyPrefixed) return normalizedPath;
  return normalizedPath === '/' ? base : `${basePrefix}${normalizedPath}`;
}

export function stripBase(pathname: string): string {
  const base = normalizeBase(configuredBase());
  if (base === '/') return pathname || '/';

  const basePrefix = base.slice(0, -1);
  if (pathname === basePrefix) return '/';
  if (pathname.startsWith(`${basePrefix}/`)) {
    return pathname.slice(basePrefix.length) || '/';
  }
  return pathname || '/';
}

export function slugifyTag(tag: string): string {
  const slug = tag
    .normalize('NFKC')
    .replace(/[A-Z]/g, (char) => char.toLowerCase())
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');

  return slug || encodeURIComponent(tag);
}
