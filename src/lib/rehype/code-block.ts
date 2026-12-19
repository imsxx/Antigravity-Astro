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

function getClassName(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map(String).filter(Boolean);
  }
  if (typeof value === 'string') {
    return value.split(/\s+/).filter(Boolean);
  }
  return [];
}

function getLanguage(pre: HastNode, classNames: string[]): string {
  const properties = pre.properties ?? {};
  const explicit =
    properties.dataLanguage ??
    properties['data-language'] ??
    properties.lang ??
    properties.language;

  if (typeof explicit === 'string' && explicit) return explicit;
  const languageClass = classNames.find((name) => name.startsWith('language-'));
  return languageClass ? languageClass.slice('language-'.length) : 'code';
}

function createCodeBlock(pre: HastNode): HastNode {
  const properties = pre.properties ?? {};
  const classNames = getClassName(properties.className ?? properties.class);
  const language = getLanguage(pre, classNames);
  const rawSource = getTextContent(pre).replace(/\r?\n$/, '');
  const normalizedProperties = { ...properties };
  delete normalizedProperties.class;

  pre.properties = {
    ...normalizedProperties,
    className: [...classNames.filter((name) => name !== 'wrapped-pre'), 'wrapped-pre'],
  };

  return h(
    'div',
    {
      className: 'code-block-wrapper',
      dataCodeBlock: '',
    },
    h(
      'div',
      { className: 'code-block-header' },
      h('span', { className: 'code-lang' }, language),
      h('button', { type: 'button', className: 'code-copy-btn', dataCodeCopy: '' }, '复制'),
    ),
    pre as never,
    h(
      'div',
      {
        className: 'code-source',
        hidden: true,
        dataCodeSource: '',
      },
      rawSource,
    ),
  );
}

function visit(parent: HastNode): void {
  if (!parent.children) return;

  for (let index = 0; index < parent.children.length; index += 1) {
    const child = parent.children[index];
    if (child.tagName === 'pre') {
      parent.children[index] = createCodeBlock(child);
      continue;
    }
    visit(child);
  }
}

export default function rehypeCodeBlockShell() {
  return (tree: HastNode): void => {
    visit(tree);
  };
}
