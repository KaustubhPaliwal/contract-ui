import type { ContractNode } from '../types/contract';
import { isTextNode } from '../types/contract';
import { withMarks } from '../utils/marks';
import { TextLeaf } from './nodes/TextLeaf';
import { MentionBadge } from './nodes/MentionBadge';
import { ClauseSection } from './nodes/ClauseSection';

interface NodeRendererProps {
  node: ContractNode;
}

function renderChildren(children?: ContractNode[]) {
  if (!children) return null;
  return children.map((child, i) => <NodeRenderer key={i} node={child} />);
}

// Node types that are block-level in HTML — used to detect invalid <p> nesting
const BLOCK_TYPES = new Set(['clause', 'block', 'ul', 'ol', 'h1', 'h2', 'h3', 'h4']);

// <p> cannot contain block elements per HTML spec; renders <div> instead to avoid browser quirks
function hasBlockChildren(children?: ContractNode[]): boolean {
  if (!children) return false;
  return children.some((child) => 'type' in child && BLOCK_TYPES.has(child.type));
}

export function NodeRenderer({ node }: NodeRendererProps) {
  if (isTextNode(node)) {
    return <TextLeaf node={node} />;
  }

  switch (node.type) {
    case 'mention':
      return withMarks(node, <MentionBadge node={node} />);

    case 'block':
      return withMarks(node, <section>{renderChildren(node.children)}</section>);

    case 'clause': {
      const content = renderChildren(node.children);
      return withMarks(node, <ClauseSection label={node.clauseLabel}>{content}</ClauseSection>);
    }

    case 'h1':
      return (
        <h1 className="font-serif text-3xl md:text-4xl font-bold mb-4 leading-tight">
          {withMarks(node, renderChildren(node.children))}
        </h1>
      );

    case 'h2':
      return (
        <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3">
          {withMarks(node, renderChildren(node.children))}
        </h2>
      );

    case 'h3':
      return (
        <h3 className="font-serif text-xl md:text-2xl font-bold mb-2">
          {withMarks(node, renderChildren(node.children))}
        </h3>
      );

    case 'h4':
      return (
        <h4 className="font-sans text-base mb-1">
          {withMarks(node, renderChildren(node.children))}
        </h4>
      );

    case 'p': {
      // Some 'p' nodes have text directly (used as inline text containers in the JSON)
      if ('text' in node && typeof node.text === 'string') {
        return <span className="whitespace-pre-wrap">{withMarks(node, node.text)}</span>;
      }
      // Use <div> when children contain block-level elements to avoid invalid HTML nesting
      if (hasBlockChildren(node.children)) {
        return (
          <div className="leading-relaxed whitespace-pre-wrap">{withMarks(node, renderChildren(node.children))}</div>
        );
      }
      return <p className="leading-relaxed whitespace-pre-wrap">{withMarks(node, renderChildren(node.children))}</p>;
    }

    case 'ul':
      return (
        <ul className="list-disc ml-6 space-y-1 my-2">
          {withMarks(node, renderChildren(node.children))}
        </ul>
      );

    case 'ol':
      return (
        <ol className="list-decimal ml-6 space-y-1 my-2">
          {withMarks(node, renderChildren(node.children))}
        </ol>
      );

    case 'li':
      return <li className="leading-relaxed">{withMarks(node, renderChildren(node.children))}</li>;

    case 'lic':
      return <>{withMarks(node, renderChildren(node.children))}</>;

    default:
      return null;
  }
}
