import { h } from 'hastscript';

type HastNode = {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
  value?: string;
};

const ALERT_PATTERN = /^\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]([+-])?(?:[ \t]+(.*?))?\s*$/i;

const DEFAULT_TITLES: Record<string, string> = {
  note: '说明',
  tip: '建议',
  important: '重要',
  warning: '注意',
  caution: '谨慎',
};

const ICON_PATHS: Record<string, string[]> = {
  note: ['M12 16v-4', 'M12 8h.01', 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z'],
  tip: [
    'M9 18h6',
    'M10 22h4',
    'M15.09 14c.18-.98.65-1.74 1.41-2.5A6 6 0 1 0 7.5 11.5c.76.76 1.23 1.52 1.41 2.5',
  ],
  important: [
    'm12 3 2.45 5.42 5.93.6-4.44 3.98 1.26 5.82L12 15.77 6.8 18.82l1.26-5.82L3.62 9.02l5.93-.6L12 3Z',
  ],
  warning: [
    'M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z',
    'M12 9v4',
    'M12 17h.01',
  ],
  caution: [
    'M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z',
    'M12 9v4',
    'M12 17h.01',
  ],
};

function createIcon(type: string): HastNode {
  const paths = ICON_PATHS[type] ?? ICON_PATHS.note;
  return h(
    'svg',
    {
      className: 'callout-icon',
      viewBox: '0 0 24 24',
      width: 18,
      height: 18,
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 2,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      ariaHidden: 'true',
    },
    ...paths.map((path) => h('path', { d: path })),
  );
}

function isWhitespaceText(node: HastNode | undefined): boolean {
  return node?.type === 'text' && !(node.value ?? '').trim();
}

function transformAlert(blockquote: HastNode): HastNode | null {
  const children = blockquote.children ?? [];
  const firstIndex = children.findIndex((child) => !isWhitespaceText(child));
  if (firstIndex < 0) return null;

  const paragraph = children[firstIndex];
  if (paragraph.tagName !== 'p' || !paragraph.children?.length) return null;

  const textIndex = paragraph.children.findIndex((child) => !isWhitespaceText(child));
  if (textIndex < 0) return null;

  const firstText = paragraph.children[textIndex];
  if (firstText.type !== 'text' || !firstText.value) return null;

  const newlineIndex = firstText.value.indexOf('\n');
  const markerLine = newlineIndex >= 0 ? firstText.value.slice(0, newlineIndex) : firstText.value;
  const match = markerLine.match(ALERT_PATTERN);
  if (!match) return null;

  const type = match[1].toLowerCase();
  const sign = match[2];
  const title = (match[3] ?? '').trim() || DEFAULT_TITLES[type];

  const remainingText =
    newlineIndex >= 0 ? firstText.value.slice(newlineIndex + 1).replace(/^\r?\n/, '') : '';
  const remainingParagraphChildren: HastNode[] = [];
  if (remainingText) {
    remainingParagraphChildren.push({ type: 'text', value: remainingText });
  }
  remainingParagraphChildren.push(...paragraph.children.slice(textIndex + 1));

  const bodyChildren: HastNode[] = [];
  if (
    remainingParagraphChildren.length > 0 &&
    remainingParagraphChildren.some((child) => !isWhitespaceText(child))
  ) {
    bodyChildren.push({
      ...paragraph,
      children: remainingParagraphChildren,
    });
  }

  for (const child of children.slice(firstIndex + 1)) {
    if (!isWhitespaceText(child)) bodyChildren.push(child);
  }

  const titleNode = h(
    'div',
    { className: 'callout-title' },
    createIcon(type) as never,
    h('span', {}, title),
  );
  const bodyNode = h('div', { className: 'callout-body' }, ...(bodyChildren as never[]));

  if (sign) {
    return h(
      'details',
      {
        className: ['ag-callout', `is-${type}`],
        open: sign === '+',
      },
      h('summary', { className: 'callout-title' }, createIcon(type) as never, h('span', {}, title)),
      bodyNode as never,
    );
  }

  return h(
    'div',
    {
      className: ['ag-callout', `is-${type}`],
      role: 'note',
    },
    titleNode as never,
    bodyNode as never,
  );
}

function visit(parent: HastNode): void {
  if (!parent.children) return;

  for (let index = 0; index < parent.children.length; index += 1) {
    const child = parent.children[index];
    if (child.tagName === 'blockquote') {
      const replacement = transformAlert(child);
      if (replacement) {
        parent.children[index] = replacement;
        continue;
      }
    }
    visit(child);
  }
}

export default function rehypeAlert() {
  return (tree: HastNode): void => {
    visit(tree);
  };
}
