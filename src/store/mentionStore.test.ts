import { describe, it, expect, beforeEach } from 'vitest';
import { useMentionStore, initializeMentions } from './mentionStore';
import type { ContractNode } from '../types/contract';

describe('mentionStore', () => {
  beforeEach(() => {
    useMentionStore.setState({ values: {} });
  });

  it('initializes mention values from nodes', () => {
    const nodes: ContractNode[] = [
      {
        type: 'mention',
        id: 'Provider',
        value: 'Blackmoon',
        color: 'rgb(175, 56, 235)',
        children: [{ text: 'Blackmoon' }],
      },
      {
        type: 'mention',
        id: 'Client',
        value: 'James Inc',
        color: 'rgb(175, 184, 59)',
        children: [{ text: 'James Inc' }],
      },
    ];
    initializeMentions(nodes);
    const state = useMentionStore.getState();
    expect(state.values['Provider']).toBe('Blackmoon');
    expect(state.values['Client']).toBe('James Inc');
  });

  it('updates a mention value', () => {
    initializeMentions([
      {
        type: 'mention',
        id: 'Provider',
        value: 'Blackmoon',
        color: 'rgb(175, 56, 235)',
        children: [{ text: 'Blackmoon' }],
      },
    ]);
    useMentionStore.getState().updateMention('Provider', 'Whitemoon');
    expect(useMentionStore.getState().values['Provider']).toBe('Whitemoon');
  });

  it('finds mentions nested inside other nodes', () => {
    const nodes: ContractNode[] = [
      {
        type: 'block',
        children: [
          {
            type: 'p',
            children: [
              {
                type: 'mention',
                id: 'Term',
                value: '1 year',
                color: 'rgb(126, 204, 73)',
                children: [{ text: '1 year' }],
              },
            ],
          },
        ],
      },
    ];
    initializeMentions(nodes);
    expect(useMentionStore.getState().values['Term']).toBe('1 year');
  });
});
