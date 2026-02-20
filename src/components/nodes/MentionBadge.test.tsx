import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MentionBadge } from './MentionBadge';
import { useMentionStore } from '../../store/mentionStore';
import type { MentionNode } from '../../types/contract';

const mockMention: MentionNode = {
  type: 'mention',
  id: 'Provider',
  value: 'Blackmoon',
  color: 'rgb(175, 56, 235)',
  title: "Service Provider's Name",
  children: [{ text: 'Blackmoon' }],
};

describe('MentionBadge', () => {
  beforeEach(() => {
    useMentionStore.setState({ values: { Provider: 'Blackmoon' } });
  });

  it('renders the mention value from the store', () => {
    render(<MentionBadge node={mockMention} />);
    expect(screen.getByText('Blackmoon')).toBeInTheDocument();
  });

  it('has correct aria-label', () => {
    render(<MentionBadge node={mockMention} />);
    expect(
      screen.getByRole('button', { name: /Edit Service Provider's Name/i }),
    ).toBeInTheDocument();
  });

  it('applies the background color with opacity', () => {
    render(<MentionBadge node={mockMention} />);
    const button = screen.getByRole('button');
    expect(button.style.backgroundColor).toBe('rgba(175, 56, 235, 0.2)');
  });

  it('opens popover on click', async () => {
    const user = userEvent.setup();
    render(<MentionBadge node={mockMention} />);
    await user.click(screen.getByRole('button'));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('updates store value on submit', async () => {
    const user = userEvent.setup();
    render(<MentionBadge node={mockMention} />);
    await user.click(screen.getByRole('button'));
    const input = screen.getByLabelText('Mention value');
    await user.clear(input);
    await user.type(input, 'Whitemoon');
    await user.keyboard('{Enter}');
    expect(useMentionStore.getState().values['Provider']).toBe('Whitemoon');
  });

  it('closes popover on Escape', async () => {
    const user = userEvent.setup();
    render(<MentionBadge node={mockMention} />);
    await user.click(screen.getByRole('button'));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('reflects updated store value', () => {
    useMentionStore.setState({ values: { Provider: 'Updated Corp' } });
    render(<MentionBadge node={mockMention} />);
    expect(screen.getByText('Updated Corp')).toBeInTheDocument();
  });

  it('syncs value across multiple badges with same ID', async () => {
    const user = userEvent.setup();
    render(
      <>
        <MentionBadge node={mockMention} />
        <MentionBadge node={mockMention} />
      </>,
    );
    const buttons = screen.getAllByRole('button', { name: /Edit Service Provider's Name/i });
    expect(buttons).toHaveLength(2);

    // Edit via the first badge
    await user.click(buttons[0]);
    const input = screen.getByLabelText('Mention value');
    await user.clear(input);
    await user.type(input, 'SyncCorp');
    await user.keyboard('{Enter}');

    // Both badges should reflect the new value
    expect(screen.getAllByText('SyncCorp')).toHaveLength(2);
  });
});
