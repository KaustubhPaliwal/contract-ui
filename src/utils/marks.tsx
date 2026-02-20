import type { ReactNode } from 'react';

export function withMarks(
  node: { bold?: boolean; italic?: boolean; underline?: boolean },
  content: ReactNode,
): ReactNode {
  if (node.underline) content = <u>{content}</u>;
  if (node.italic) content = <em>{content}</em>;
  if (node.bold) content = <strong>{content}</strong>;
  return content;
}
