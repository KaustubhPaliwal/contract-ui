import type { ContractNode } from '../types/contract';

function toLetter(index: number): string {
  return String.fromCharCode(97 + index); // 'a', 'b', 'c', ...
}

export function assignClauseLabels(nodes: ContractNode[]): ContractNode[] {
  // Global counter for top-level clauses (1, 2, 3…); resets per-parent for sub-clauses (a, b, c…)
  let topLevelCounter = 0;

  function walk(nodes: ContractNode[], insideClause: boolean): void {
    let subClauseCounter = 0;

    for (const node of nodes) {
      if ('type' in node && node.type === 'clause') {
        if (insideClause) {
          (node as { clauseLabel?: string }).clauseLabel = toLetter(subClauseCounter++);
        } else {
          (node as { clauseLabel?: string }).clauseLabel = String(++topLevelCounter);
        }
        if (node.children) {
          walk(node.children, true);
        }
      } else if ('children' in node && node.children) {
        walk(node.children, insideClause);
      }
    }
  }

  walk(nodes, false);
  return nodes;
}
