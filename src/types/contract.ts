export interface TextNode {
  text: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
}

interface Markable {
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
}

export interface MentionNode extends Markable {
  type: 'mention';
  id: string;
  value: string;
  color: string;
  title?: string;
  variableType?: 'Date';
  children?: ContractNode[];
}

export interface ClauseNode extends Markable {
  type: 'clause';
  title?: string;
  children?: ContractNode[];
  clauseLabel?: string;
}

export interface BlockNode extends Markable {
  type: 'block';
  title?: string;
  children?: ContractNode[];
}

export interface HeadingNode extends Markable {
  type: 'h1' | 'h2' | 'h3' | 'h4';
  title?: string;
  children?: ContractNode[];
}

export interface ParagraphNode extends Markable {
  type: 'p';
  title?: string;
  text?: string;
  children?: ContractNode[];
}

export interface ListNode extends Markable {
  type: 'ul' | 'ol';
  title?: string;
  children?: ContractNode[];
}

export interface ListItemNode extends Markable {
  type: 'li';
  title?: string;
  children?: ContractNode[];
}

export interface ListItemContentNode extends Markable {
  type: 'lic';
  title?: string;
  children?: ContractNode[];
}

export type ContractNode =
  | TextNode
  | MentionNode
  | ClauseNode
  | BlockNode
  | HeadingNode
  | ParagraphNode
  | ListNode
  | ListItemNode
  | ListItemContentNode;

export function isTextNode(node: ContractNode): node is TextNode {
  return 'text' in node && !('type' in node);
}
