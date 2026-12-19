type MdastNode = {
  type: string;
  value?: string;
  children?: MdastNode[];
  position?: {
    start?: { offset?: number };
    end?: { offset?: number };
  };
  data?: Record<string, unknown>;
};

type VFileLike = {
  value?: string | Uint8Array;
};

/**
 * Promote standalone single-line `$$...$$` paragraphs to display math nodes so
 * rehype-katex renders them in centered `\displaystyle` instead of inline math.
 */
export default function remarkDisplayMath() {
  return (tree: MdastNode, file?: VFileLike): void => {
    const source = typeof file?.value === 'string' ? file.value : '';
    if (!tree.children) return;

    const visit = (parent: MdastNode): void => {
      if (!parent.children) return;
      for (let index = 0; index < parent.children.length; index += 1) {
        const node = parent.children[index];
        if (node.type === 'paragraph' && node.children) {
          const meaningful = node.children.filter(
            (child) => !(child.type === 'text' && !(child.value ?? '').trim()),
          );
          if (meaningful.length === 1 && meaningful[0].type === 'inlineMath') {
            const mathNode = meaningful[0];
            const start = mathNode.position?.start?.offset;
            const end = mathNode.position?.end?.offset;
            const raw =
              typeof start === 'number' && typeof end === 'number' ? source.slice(start, end) : '';
            const isDoubleDollar = raw ? raw.startsWith('$$') && raw.endsWith('$$') : true;

            if (isDoubleDollar) {
              const mathValue = (mathNode.value ?? '').trim();
              parent.children[index] = {
                type: 'math',
                value: mathValue,
                data: {
                  hName: 'pre',
                  hChildren: [
                    {
                      type: 'element',
                      tagName: 'code',
                      properties: { className: ['language-math', 'math-display'] },
                      children: [{ type: 'text', value: mathValue }],
                    },
                  ],
                },
              };
              continue;
            }
          }
        }
        visit(node);
      }
    };

    visit(tree);
  };
}
