import { useEffect, useMemo } from 'react';
import contractData from '../../input.json';
import type { ContractNode } from '../types/contract';
import { assignClauseLabels } from '../utils/clauseNumbering';
import { initializeMentions } from '../store/mentionStore';
import { NodeRenderer } from './NodeRenderer';

export function ContractDocument() {
  const nodes = useMemo(() => {
    const data = structuredClone(contractData) as ContractNode[];
    assignClauseLabels(data);
    return data;
  }, []);

  useEffect(() => {
    initializeMentions(nodes);
  }, [nodes]);

  // whitespace-pre-wrap preserves intentional whitespace/newlines from the JSON text nodes
  return (
    <article className="font-sans text-base text-brand-green leading-relaxed whitespace-pre-wrap">
      {nodes.map((node, i) => (
        <NodeRenderer key={i} node={node} />
      ))}
    </article>
  );
}
