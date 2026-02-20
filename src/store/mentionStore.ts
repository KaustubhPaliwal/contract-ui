import { create } from 'zustand';
import type { ContractNode } from '../types/contract';

interface MentionStore {
  values: Record<string, string>;
  updateMention: (id: string, value: string) => void;
}

export const useMentionStore = create<MentionStore>((set) => ({
  values: {},
  updateMention: (id, value) =>
    set((state) => ({
      values: { ...state.values, [id]: value },
    })),
}));

export function initializeMentions(nodes: ContractNode[]): void {
  const values: Record<string, string> = {};

  function walk(nodes: ContractNode[]): void {
    for (const node of nodes) {
      if ('type' in node && node.type === 'mention') {
        values[node.id] = node.value;
      }
      if ('children' in node && node.children) {
        walk(node.children);
      }
    }
  }

  walk(nodes);
  useMentionStore.setState({ values });
}
