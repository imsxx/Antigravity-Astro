import { siteConfig } from '../../config/site';

type HastNode = {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

function normalizeBase(base: string): string {
  if (!base || base === '/') return '/';
  const withLeadingSlash = base.startsWith('/') ? base : `/${base}`;
  return withLeadingSlash.endsWith('/') ? withLeadingSlash : `${withLeadingSlash}/`;
}

function prefixRootPath(value: string, base: string): string {
  if (!value.startsWith('/') || value.startsWith('//')) return value;

  const basePrefix = base.slice(0, -1);
  const alreadyPrefixed =
    value === basePrefix ||
    value.startsWith(`${basePrefix}/`) ||
    value.startsWith(`${basePrefix}?`) ||
    value.startsWith(`${basePrefix}#`);
  if (alreadyPrefixed) return value;

  return value === '/' ? base : `${basePrefix}${value}`;
}

function visit(node: HastNode, base: string): void {
  if (!node.children) return;

  for (const child of node.children) {
    if (child.tagName === 'a' && typeof child.properties?.href === 'string') {
      child.properties.href = prefixRootPath(child.properties.href, base);
    }
    if (child.tagName === 'img' && typeof child.properties?.src === 'string') {
      child.properties.src = prefixRootPath(child.properties.src, base);
    }
    visit(child, base);
  }
}

export default function rehypeBaseLinks() {
  return (tree: HastNode): void => {
    const base = normalizeBase(siteConfig.base);
    if (base === '/') return;
    visit(tree, base);
  };
}
