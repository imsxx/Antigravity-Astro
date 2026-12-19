import GithubSlugger from 'github-slugger';
import { h } from 'hastscript';

type HastNode = {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
  value?: string;
};

function getTextContent(node: HastNode): string {
  if (node.type === 'text') return node.value ?? '';
  return (node.children ?? []).map(getTextContent).join('');
}

function visit(parent: HastNode, slugger: GithubSlugger): void {
  if (!parent.children) return;

  for (const child of parent.children) {
    if (child.tagName && /^h[2-6]$/.test(child.tagName)) {
      const properties = child.properties ?? {};
      const existingId =
        typeof properties.id === 'string' && properties.id.trim() ? properties.id : null;
      const id = existingId ?? slugger.slug(getTextContent(child).trim() || 'section');

      if (existingId) {
        slugger.slug(existingId, true);
      }

      child.properties = { ...properties, id };
      child.children = child.children ?? [];
      child.children.push(
        h(
          'a',
          {
            className: 'heading-anchor',
            href: `#${id}`,
            'aria-label': '本节链接',
          },
          '#',
        ),
      );
      continue;
    }

    visit(child, slugger);
  }
}

export default function rehypeHeadingAnchors() {
  return (tree: HastNode): void => {
    visit(tree, new GithubSlugger());
  };
}
