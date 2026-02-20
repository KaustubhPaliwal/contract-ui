import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { NodeRenderer } from './NodeRenderer';
import { useMentionStore } from '../store/mentionStore';
import type { ContractNode } from '../types/contract';

describe('NodeRenderer', () => {
  beforeEach(() => {
    useMentionStore.setState({ values: {} });
  });

  it('renders a text node', () => {
    const node: ContractNode = { text: 'Hello world' };
    render(<NodeRenderer node={node} />);
    expect(screen.getByText('Hello world')).toBeInTheDocument();
  });

  it('renders bold text', () => {
    const node: ContractNode = { text: 'Bold text', bold: true };
    const { container } = render(<NodeRenderer node={node} />);
    expect(container.querySelector('strong')).toHaveTextContent('Bold text');
  });

  it('renders italic text', () => {
    const node: ContractNode = { text: 'Italic text', italic: true };
    const { container } = render(<NodeRenderer node={node} />);
    expect(container.querySelector('em')).toHaveTextContent('Italic text');
  });

  it('renders underlined text', () => {
    const node: ContractNode = { text: 'Underlined', underline: true };
    const { container } = render(<NodeRenderer node={node} />);
    expect(container.querySelector('u')).toHaveTextContent('Underlined');
  });

  it('renders an h1 heading', () => {
    const node: ContractNode = {
      type: 'h1',
      children: [{ text: 'Service Agreement' }],
    };
    render(<NodeRenderer node={node} />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Service Agreement');
  });

  it('renders an h4 heading', () => {
    const node: ContractNode = {
      type: 'h4',
      children: [{ text: 'Key Details.' }],
    };
    render(<NodeRenderer node={node} />);
    expect(screen.getByRole('heading', { level: 4 })).toHaveTextContent('Key Details.');
  });

  it('renders a paragraph', () => {
    const node: ContractNode = {
      type: 'p',
      children: [{ text: 'Paragraph text' }],
    };
    render(<NodeRenderer node={node} />);
    expect(screen.getByText('Paragraph text')).toBeInTheDocument();
  });

  it('renders an unordered list', () => {
    const node: ContractNode = {
      type: 'ul',
      children: [
        {
          type: 'li',
          children: [
            {
              type: 'lic',
              children: [{ text: 'Item 1' }],
            },
          ],
        },
      ],
    };
    render(<NodeRenderer node={node} />);
    expect(screen.getByRole('list')).toBeInTheDocument();
    expect(screen.getByText('Item 1')).toBeInTheDocument();
  });

  it('renders a mention badge', () => {
    useMentionStore.setState({ values: { Provider: 'Blackmoon' } });
    const node: ContractNode = {
      type: 'mention',
      id: 'Provider',
      value: 'Blackmoon',
      color: 'rgb(175, 56, 235)',
      title: 'Provider',
      children: [{ text: 'Blackmoon' }],
    };
    render(<NodeRenderer node={node} />);
    expect(screen.getByRole('button', { name: /Edit Provider/i })).toBeInTheDocument();
  });

  it('renders a clause section with label', () => {
    const node: ContractNode = {
      type: 'clause',
      clauseLabel: '1',
      children: [
        {
          type: 'h4',
          children: [{ text: 'Key Details.' }],
        },
      ],
    };
    render(<NodeRenderer node={node} />);
    expect(screen.getByText('1.')).toBeInTheDocument();
    expect(screen.getByText('Key Details.')).toBeInTheDocument();
  });

  it('handles unknown node types gracefully', () => {
    const node = { type: 'unknown-type', children: [] } as unknown as ContractNode;
    const { container } = render(<NodeRenderer node={node} />);
    expect(container.innerHTML).toBe('');
  });

  it('renders a p node with direct text property', () => {
    const node: ContractNode = {
      type: 'p',
      text: ' means something important.',
    };
    render(<NodeRenderer node={node} />);
    expect(screen.getByText(/means something important/)).toBeInTheDocument();
  });

  it('renders p with block children as div', () => {
    const node: ContractNode = {
      type: 'p',
      children: [
        {
          type: 'clause',
          children: [{ text: 'Clause inside p' }],
        },
      ],
    };
    const { container } = render(<NodeRenderer node={node} />);
    // Should be a <div>, not a <p>, to avoid invalid HTML nesting
    const wrapper = container.firstElementChild;
    expect(wrapper?.tagName).toBe('DIV');
    expect(wrapper).toHaveTextContent('Clause inside p');
  });

  it('applies marks to mention nodes', () => {
    useMentionStore.setState({ values: { Provider: 'Blackmoon' } });
    const node: ContractNode = {
      type: 'mention',
      id: 'Provider',
      value: 'Blackmoon',
      color: 'rgb(175, 56, 235)',
      title: 'Provider',
      bold: true,
      children: [{ text: 'Blackmoon' }],
    };
    const { container } = render(<NodeRenderer node={node} />);
    expect(container.querySelector('strong')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Edit Provider/i })).toBeInTheDocument();
  });

  it('applies marks to block nodes', () => {
    const node: ContractNode = {
      type: 'block',
      italic: true,
      children: [{ text: 'Block content' }],
    };
    const { container } = render(<NodeRenderer node={node} />);
    expect(container.querySelector('em')).toBeInTheDocument();
    expect(container.querySelector('section')).toHaveTextContent('Block content');
  });
});
