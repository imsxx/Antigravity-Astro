import { h } from 'hastscript';
import { siteConfig } from '../../config/site';

type HastNode = {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
  value?: string;
};

type RehypeFile = {
  data?: {
    astro?: {
      frontmatter?: {
        lightbox?: unknown;
      };
    };
  };
};

function isWhitespaceText(node: HastNode): boolean {
  return node.type === 'text' && !(node.value ?? '').trim();
}

function resolveLightbox(flag: unknown): boolean {
  if (typeof flag === 'boolean') return flag;
  if (flag && typeof flag === 'object' && 'enabled' in flag && typeof flag.enabled === 'boolean') {
    return flag.enabled;
  }
  return siteConfig.features.lightbox;
}

function transformParagraph(paragraph: HastNode, lightbox: boolean): HastNode | null {
  const children = paragraph.children ?? [];
  const meaningful = children.filter((child) => !isWhitespaceText(child));
  if (meaningful.length !== 1) return null;

  const image = meaningful[0];
  if (image.tagName !== 'img') return null;

  const imageProperties = { ...(image.properties ?? {}) };
  const title =
    typeof imageProperties.title === 'string' && imageProperties.title.trim()
      ? imageProperties.title
      : null;

  delete imageProperties.title;
  imageProperties.loading = imageProperties.loading ?? 'lazy';
  imageProperties.decoding = imageProperties.decoding ?? 'async';
  image.properties = imageProperties;

  const figureChildren: HastNode[] = [image];
  if (title) {
    figureChildren.push(h('figcaption', {}, title));
  }

  return h(
    'figure',
    {
      className: 'prose-figure',
      dataLightbox: String(lightbox),
    },
    ...(figureChildren as never[]),
  );
}

function visit(parent: HastNode, lightbox: boolean): void {
  if (!parent.children) return;

  for (let index = 0; index < parent.children.length; index += 1) {
    const child = parent.children[index];
    if (child.tagName === 'p') {
      const replacement = transformParagraph(child, lightbox);
      if (replacement) {
        parent.children[index] = replacement;
        continue;
      }
    }
    visit(child, lightbox);
  }
}

export default function rehypeImageFigure() {
  return (tree: HastNode, file?: RehypeFile): void => {
    const lightbox = resolveLightbox(file?.data?.astro?.frontmatter?.lightbox);
    visit(tree, lightbox);
  };
}
