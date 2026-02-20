import { describe, it, expect } from 'vitest';
import { assignClauseLabels } from './clauseNumbering';
import type { ContractNode } from '../types/contract';

describe('assignClauseLabels', () => {
  it('assigns sequential numeric labels to top-level clauses', () => {
    const nodes: ContractNode[] = [
      { type: 'clause', title: 'First', children: [] },
      { type: 'clause', title: 'Second', children: [] },
      { type: 'clause', title: 'Third', children: [] },
    ];
    assignClauseLabels(nodes);
    expect((nodes[0] as { clauseLabel?: string }).clauseLabel).toBe('1');
    expect((nodes[1] as { clauseLabel?: string }).clauseLabel).toBe('2');
    expect((nodes[2] as { clauseLabel?: string }).clauseLabel).toBe('3');
  });

  it('assigns alphabetical labels to nested sub-clauses', () => {
    const nodes: ContractNode[] = [
      {
        type: 'clause',
        title: 'Parent',
        children: [
          { type: 'clause', title: 'Sub A', children: [] },
          { type: 'clause', title: 'Sub B', children: [] },
        ],
      },
    ];
    assignClauseLabels(nodes);
    expect((nodes[0] as { clauseLabel?: string }).clauseLabel).toBe('1');
    const children = (nodes[0] as { children: ContractNode[] }).children;
    expect((children[0] as { clauseLabel?: string }).clauseLabel).toBe('a');
    expect((children[1] as { clauseLabel?: string }).clauseLabel).toBe('b');
  });

  it('handles clause inside a paragraph (top-level numbering)', () => {
    const nodes: ContractNode[] = [
      { type: 'clause', title: 'First', children: [] },
      {
        type: 'p',
        children: [{ type: 'clause', title: 'Inside P', children: [] }],
      },
    ];
    assignClauseLabels(nodes);
    expect((nodes[0] as { clauseLabel?: string }).clauseLabel).toBe('1');
    const pChildren = (nodes[1] as { children: ContractNode[] }).children;
    expect((pChildren[0] as { clauseLabel?: string }).clauseLabel).toBe('2');
  });

  it('handles empty children', () => {
    const nodes: ContractNode[] = [{ type: 'clause', title: 'Empty', children: [] }];
    assignClauseLabels(nodes);
    expect((nodes[0] as { clauseLabel?: string }).clauseLabel).toBe('1');
  });

  it('handles the full contract structure correctly', () => {
    // Mimics the real input.json structure: Key Details, Definitions (with sub-clauses), Agreement to Provide Services (inside p)
    const nodes: ContractNode[] = [
      {
        type: 'block',
        children: [
          { type: 'clause', title: 'Key Details', children: [] },
          {
            type: 'clause',
            title: 'Definitions',
            children: [
              { type: 'clause', title: 'Business Day', children: [] },
              { type: 'clause', title: 'Charges', children: [] },
            ],
          },
          {
            type: 'p',
            children: [{ type: 'clause', title: 'Agreement to Provide Services', children: [] }],
          },
        ],
      },
    ];
    assignClauseLabels(nodes);

    const block = nodes[0] as { children: ContractNode[] };
    expect((block.children[0] as { clauseLabel?: string }).clauseLabel).toBe('1');
    expect((block.children[1] as { clauseLabel?: string }).clauseLabel).toBe('2');

    const defChildren = (block.children[1] as { children: ContractNode[] }).children;
    expect((defChildren[0] as { clauseLabel?: string }).clauseLabel).toBe('a');
    expect((defChildren[1] as { clauseLabel?: string }).clauseLabel).toBe('b');

    const pChildren = (block.children[2] as { children: ContractNode[] }).children;
    expect((pChildren[0] as { clauseLabel?: string }).clauseLabel).toBe('3');
  });
});
