import type { TextNode } from '../../types/contract';
import { withMarks } from '../../utils/marks';

interface TextLeafProps {
  node: TextNode;
}

export function TextLeaf({ node }: TextLeafProps) {
  const content = withMarks(node, node.text);
  return <>{content}</>;
}
